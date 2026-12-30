using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;
using ArchiSteamFarm.Core;
using ArchiSteamFarm.Steam;
using ArchiSteamFarm.Steam.Data;

namespace MonkeyBusinessPlugin.Services;

/* Card trades support for the Monkey Business panel:
   - mbinvread: read one public inventory through a connected ASF bot and
     return only the matchable items. The result is kept on disk, so the next
     scan reuses a fresh copy.
   - mbinvauto: turn the background refresh of old saved inventories on or off.
   - mbprofiles: read the small profile XML pages, to find profiles that are
     private, trade banned, or limited before an inventory read. */
public sealed class InventoryScanService {
	public const string InventoryReadCommand = "mbinvread";
	public const string InventoryAutoCommand = "mbinvauto";
	public const string ProfilesCommand = "mbprofiles";

	private const uint SteamAppID = 753;
	private const ulong SteamContextID = 6;
	private const int RefreshAgeMinutes = 45;
	private const int BackgroundTickSeconds = 4;
	private const int ProfileBatchMax = 25;
	private const int ProfilePauseMs = 150;
	private const int MaxStoredItems = 50000;
	private const int DefaultItemMax = 20000;
	private const int DefaultAgeSeconds = 3600;

	private static readonly HashSet<EAssetType> MatchableTypes = [
		EAssetType.TradingCard, EAssetType.FoilTradingCard, EAssetType.ProfileBackground, EAssetType.Emoticon
	];

	public static InventoryScanService Instance { get; } = new();

	private readonly SemaphoreSlim readGate = new(1, 1);
	private readonly string cacheDirectory;
	private readonly string autoPath;
	private readonly HttpClient profileClient;

	private InventoryScanService() {
		string? pluginDirectory = Path.GetDirectoryName(typeof(MonkeyBusinessPlugin).Assembly.Location);
		pluginDirectory = string.IsNullOrEmpty(pluginDirectory) ? AppContext.BaseDirectory : pluginDirectory;
		cacheDirectory = Path.Combine(pluginDirectory, "inventory-cache");
		autoPath = Path.Combine(cacheDirectory, "background-refresh.txt");
		profileClient = new HttpClient(new SocketsHttpHandler { AutomaticDecompression = System.Net.DecompressionMethods.All }) {
			Timeout = TimeSpan.FromSeconds(30)
		};
		profileClient.DefaultRequestHeaders.UserAgent.ParseAdd("Mozilla/5.0 (compatible; MonkeyBusinessPlugin/4.2.20)");
	}

	public void StartBackgroundRefresh() => _ = BackgroundLoopAsync();

	public async Task<string?> HandleCommandAsync(Bot requestingBot, EBotUserAccess access, string command, IReadOnlyList<string> args, CancellationToken cancellationToken = default) {
		ArgumentNullException.ThrowIfNull(requestingBot);
		ArgumentNullException.ThrowIfNull(args);

		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? requestingBot.Commands.FormatBotResponse($"Access denied. {command} requires Master access.") : null;
		}

		try {
			if (command == InventoryReadCommand) {
				if ((args.Count < 2) || !TryParseSteamID(args[1], out string steamid)) {
					return requestingBot.Commands.FormatBotResponse($"Usage: {InventoryReadCommand} <steamid64> [maxItems] [maxAgeSeconds]");
				}
				int maxItems = DefaultItemMax;
				if ((args.Count >= 3) && (!int.TryParse(args[2], NumberStyles.None, CultureInfo.InvariantCulture, out maxItems) || (maxItems < 0))) {
					maxItems = DefaultItemMax;
				}
				int maxAge = DefaultAgeSeconds;
				if ((args.Count >= 4) && (!int.TryParse(args[3], NumberStyles.None, CultureInfo.InvariantCulture, out maxAge) || (maxAge < 0))) {
					maxAge = DefaultAgeSeconds;
				}
				CachedInventory entry = await GetInventoryEntryAsync(requestingBot, steamid, maxItems, maxAge, cancellationToken).ConfigureAwait(false);
				string payload = Convert.ToBase64String(Encoding.UTF8.GetBytes(JsonSerializer.Serialize(entry)));
				return requestingBot.Commands.FormatBotResponse($"MBINV:{payload}");
			}

			if (command == ProfilesCommand) {
				if (args.Count != 2) {
					return requestingBot.Commands.FormatBotResponse($"Usage: {ProfilesCommand} <steamid64,steamid64,...>");
				}
				List<string> ids = [];
				foreach (string part in args[1].Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)) {
					if (TryParseSteamID(part, out string id) && !ids.Contains(id)) {
						ids.Add(id);
					}
				}
				if (ids.Count == 0) {
					return requestingBot.Commands.FormatBotResponse("Give at least one 17-digit SteamID64 value.");
				}
				if (ids.Count > ProfileBatchMax) {
					return requestingBot.Commands.FormatBotResponse($"Give at most {ProfileBatchMax} SteamID64 values per call.");
				}
				Dictionary<string, ProfileInfo> results = await ReadProfilesAsync(ids, cancellationToken).ConfigureAwait(false);
				string payload = Convert.ToBase64String(Encoding.UTF8.GetBytes(JsonSerializer.Serialize(results)));
				return requestingBot.Commands.FormatBotResponse($"MBPROFILES:{payload}");
			}

			if (command == InventoryAutoCommand) {
				if (args.Count > 2) {
					return requestingBot.Commands.FormatBotResponse($"Usage: {InventoryAutoCommand} [on|off]");
				}
				if (args.Count == 2) {
					string value = args[1].ToLowerInvariant();
					if (value is not ("on" or "off")) {
						return requestingBot.Commands.FormatBotResponse($"Usage: {InventoryAutoCommand} [on|off]");
					}
					SetAutoRefresh(value == "on");
				}
				object body = new { auto = IsAutoRefreshOn() };
				string payload = Convert.ToBase64String(Encoding.UTF8.GetBytes(JsonSerializer.Serialize(body)));
				return requestingBot.Commands.FormatBotResponse($"MBAUTO:{payload}");
			}

			return null;
		} catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or JsonException or ArgumentException or InvalidOperationException) {
			requestingBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"{command} failed: {exception.Message}");
		}
	}

	private async Task<CachedInventory> GetInventoryEntryAsync(Bot requestingBot, string steamid, int maxItems, int maxAgeSeconds, CancellationToken cancellationToken) {
		long now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();

		if (maxAgeSeconds > 0) {
			CachedInventory? cached = LoadEntry(steamid);
			if ((cached != null) && (now - cached.Time <= (maxAgeSeconds * 1000L)) && ((maxItems <= 0) || (cached.Total <= maxItems))) {
				cached.Cached = true;
				return cached;
			}
		}

		Bot? bot = FindConnectedBot(requestingBot);
		if (bot == null) {
			return new CachedInventory {
				SteamID = steamid,
				Time = now,
				Status = "nobot",
				Message = "No ASF bot is connected and logged on."
			};
		}

		await readGate.WaitAsync(cancellationToken).ConfigureAwait(false);
		try {
			if (maxAgeSeconds > 0) {
				CachedInventory? cached = LoadEntry(steamid);
				if ((cached != null) && (now - cached.Time <= (maxAgeSeconds * 1000L)) && ((maxItems <= 0) || (cached.Total <= maxItems))) {
					cached.Cached = true;
					return cached;
				}
			}
			CachedInventory entry = await ReadFromSteamAsync(bot, steamid, maxItems, cancellationToken).ConfigureAwait(false);
			SaveEntry(entry);
			return entry;
		} finally {
			readGate.Release();
		}
	}

	private static async Task<CachedInventory> ReadFromSteamAsync(Bot bot, string steamid, int maxItems, CancellationToken cancellationToken) {
		ulong id = ulong.Parse(steamid, CultureInfo.InvariantCulture);
		CachedInventory entry = new() {
			SteamID = steamid,
			Time = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(),
			Status = "ok"
		};

		try {
			IAsyncEnumerable<Asset> source = (id == bot.SteamID)
				? bot.ArchiHandler.GetMyInventoryAsync(SteamAppID, SteamContextID)
				: bot.ArchiWebHandler.GetInventoryAsync(id, SteamAppID, SteamContextID, 2000, "english");

			long total = 0;

			await foreach (Asset asset in source.WithCancellation(cancellationToken).ConfigureAwait(false)) {
				if ((asset.AppID != SteamAppID) || (asset.ContextID != SteamContextID)) {
					continue;
				}
				total += asset.Amount == 0 ? 1 : asset.Amount;
				if ((maxItems > 0) && (total > maxItems)) {
					entry.Status = "large";
					entry.Total = (int) Math.Min(total, int.MaxValue);
					entry.Assets.Clear();
					entry.Time = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
					return entry;
				}
				CachedItem? item = ToCachedItem(asset);
				if ((item != null) && (entry.Assets.Count < MaxStoredItems)) {
					entry.Assets.Add(item);
				}
			}

			entry.Total = (int) Math.Min(total, int.MaxValue);
		} catch (Exception exception) {
			entry.Status = ClassifyError(exception, out string message);
			entry.Message = message;
			entry.Assets.Clear();
			ASF.ArchiLogger.LogGenericWarning($"Inventory read for {steamid} failed ({entry.Status}): {message}");
		}

		entry.Time = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
		return entry;
	}

	private static CachedItem? ToCachedItem(Asset asset) {
		if (!MatchableTypes.Contains(asset.Type)) {
			return null;
		}
		var description = asset.Description;
		if (description == null) {
			return null;
		}

		string rawName = !string.IsNullOrWhiteSpace(description.MarketHashName) ? description.MarketHashName
			: !string.IsNullOrWhiteSpace(description.MarketName) ? description.MarketName
			: description.Name ?? string.Empty;
		string name = Regex.Replace(rawName, @"\s+", " ").Trim();
		if (name.Length == 0) {
			return null;
		}

		uint realAppID = asset.RealAppID != 0 ? asset.RealAppID : description.MarketFeeApp;
		if (realAppID == 0) {
			foreach (var tag in description.Tags) {
				Match match = Regex.Match(tag.Identifier ?? string.Empty, @"^app_(\d+)$", RegexOptions.IgnoreCase);
				if (match.Success && uint.TryParse(match.Groups[1].Value, NumberStyles.None, CultureInfo.InvariantCulture, out uint tagAppID)) {
					realAppID = tagAppID;
					break;
				}
			}
		}
		if ((realAppID == 0) || (realAppID == SteamAppID)) {
			return null;
		}

		bool isEvent = false;
		foreach (var tag in description.Tags) {
			if (string.Equals(tag.Identifier, "Event", StringComparison.OrdinalIgnoreCase)) {
				isEvent = true;
				break;
			}
		}

		string icon = string.IsNullOrWhiteSpace(description.IconURL) ? string.Empty
			: description.IconURL.StartsWith("http", StringComparison.OrdinalIgnoreCase) ? description.IconURL
			: $"https://community.cloudflare.steamstatic.com/economy/image/{description.IconURL}/96fx96f";

		return new CachedItem {
			Id = asset.AssetID.ToString(CultureInfo.InvariantCulture),
			Name = name,
			Type = asset.Type.ToString(),
			RealAppId = realAppID.ToString(CultureInfo.InvariantCulture),
			Tradable = asset.Tradable,
			Event = isEvent,
			Icon = icon
		};
	}

	private static string ClassifyError(Exception exception, out string message) {
		StringBuilder text = new();
		for (Exception? current = exception; current != null; current = current.InnerException) {
			if (text.Length > 0) {
				text.Append(" | ");
			}
			text.Append(current.Message);
		}
		message = text.ToString();
		string lower = message.ToLowerInvariant();
		if (lower.Contains("private") || lower.Contains("403") || lower.Contains("forbidden")) {
			return "private";
		}
		if (lower.Contains("429") || lower.Contains("too many") || lower.Contains("rate limit") || lower.Contains("ratelimit")) {
			return "ratelimited";
		}
		if (lower.Contains("timeout") || lower.Contains("timed out")) {
			return "timeout";
		}
		if (lower.Contains("500") || lower.Contains("502") || lower.Contains("503") || lower.Contains("504") || lower.Contains("busy") || lower.Contains("unavailable")) {
			return "busy";
		}
		return "error";
	}

	private CachedInventory? LoadEntry(string steamid) {
		try {
			string path = Path.Combine(cacheDirectory, steamid + ".json");
			if (!File.Exists(path)) {
				return null;
			}
			CachedInventory? entry = JsonSerializer.Deserialize<CachedInventory>(File.ReadAllText(path));
			if ((entry == null) || (entry.SteamID != steamid) || (entry.Status.Length == 0)) {
				return null;
			}
			return entry;
		} catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or JsonException) {
			ASF.ArchiLogger.LogGenericWarningException(exception);
			return null;
		}
	}

	private void SaveEntry(CachedInventory entry) {
		try {
			Directory.CreateDirectory(cacheDirectory);
			JsonPersistence.WriteAtomically(Path.Combine(cacheDirectory, entry.SteamID + ".json"), JsonSerializer.Serialize(entry));
		} catch (Exception exception) when (exception is IOException or UnauthorizedAccessException) {
			ASF.ArchiLogger.LogGenericWarningException(exception);
		}
	}

	private bool IsAutoRefreshOn() {
		try {
			return !File.Exists(autoPath) || !File.ReadAllText(autoPath).Trim().Equals("off", StringComparison.OrdinalIgnoreCase);
		} catch (Exception exception) when (exception is IOException or UnauthorizedAccessException) {
			return true;
		}
	}

	private void SetAutoRefresh(bool on) {
		Directory.CreateDirectory(cacheDirectory);
		JsonPersistence.WriteAtomically(autoPath, on ? "on" : "off");
	}

	private async Task BackgroundLoopAsync() {
		using PeriodicTimer timer = new(TimeSpan.FromSeconds(BackgroundTickSeconds));
		while (await timer.WaitForNextTickAsync().ConfigureAwait(false)) {
			try {
				await RefreshOldestAsync().ConfigureAwait(false);
			} catch (Exception exception) {
				ASF.ArchiLogger.LogGenericWarningException(exception);
			}
		}
	}

	private async Task RefreshOldestAsync() {
		if (!IsAutoRefreshOn() || !Directory.Exists(cacheDirectory)) {
			return;
		}
		Bot? bot = FindConnectedBot(null);
		if (bot == null) {
			return;
		}
		long cutoff = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - (RefreshAgeMinutes * 60_000L);
		string? pick = null;
		long oldest = long.MaxValue;

		foreach (string file in Directory.EnumerateFiles(cacheDirectory, "*.json")) {
			string name = Path.GetFileNameWithoutExtension(file);
			if (!TryParseSteamID(name, out _)) {
				continue;
			}
			try {
				using JsonDocument document = JsonDocument.Parse(File.ReadAllText(file));
				JsonElement root = document.RootElement;
				if (root.ValueKind != JsonValueKind.Object) {
					continue;
				}
				string status = root.TryGetProperty("status", out JsonElement statusElement) ? statusElement.GetString() ?? string.Empty : string.Empty;
				long time = root.TryGetProperty("time", out JsonElement timeElement) && timeElement.TryGetInt64(out long parsedTime) ? parsedTime : 0;
				if ((status != "ok") || (time > cutoff)) {
					continue;
				}
				if (time < oldest) {
					oldest = time;
					pick = name;
				}
			} catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or JsonException) {
				continue;
			}
		}

		if (pick == null) {
			return;
		}

		await readGate.WaitAsync().ConfigureAwait(false);
		try {
			CachedInventory entry = await ReadFromSteamAsync(bot, pick, 0, CancellationToken.None).ConfigureAwait(false);
			SaveEntry(entry);
		} finally {
			readGate.Release();
		}
	}

	private async Task<Dictionary<string, ProfileInfo>> ReadProfilesAsync(IReadOnlyList<string> ids, CancellationToken cancellationToken) {
		Dictionary<string, ProfileInfo> results = new();

		for (int i = 0; i < ids.Count; i++) {
			if (cancellationToken.IsCancellationRequested) {
				break;
			}
			string id = ids[i];
			ProfileInfo info = new();
			string url = $"https://steamcommunity.com/profiles/{id}/?xml=1";

			try {
				using HttpResponseMessage response = await GetProfileWithRetryAsync(url, cancellationToken).ConfigureAwait(false);
				if (!response.IsSuccessStatusCode) {
					info.Error = $"HTTP {(int) response.StatusCode}";
				} else {
					string xml = await response.Content.ReadAsStringAsync(cancellationToken).ConfigureAwait(false);
					info.Privacy = XmlValue(xml, "privacyState");
					info.TradeBan = XmlValue(xml, "tradeBanState");
					info.Limited = XmlValue(xml, "isLimitedAccount") == "1" ? 1 : 0;
					info.Vac = XmlValue(xml, "vacBanned") == "1" ? 1 : 0;
					if (info.Privacy.Length == 0) {
						info.Error = Regex.IsMatch(xml, "<error>", RegexOptions.IgnoreCase) ? "not found" : "no profile data";
					}
				}
			} catch (Exception exception) when (exception is HttpRequestException or TaskCanceledException) {
				info.Error = "no answer";
			}

			results[id] = info;

			if (i + 1 < ids.Count) {
				try {
					await Task.Delay(ProfilePauseMs, cancellationToken).ConfigureAwait(false);
				} catch (TaskCanceledException) {
					break;
				}
			}
		}

		return results;
	}

	private async Task<HttpResponseMessage> GetProfileWithRetryAsync(string url, CancellationToken cancellationToken) {
		for (int attempt = 0; ; attempt++) {
			HttpResponseMessage response = await profileClient.GetAsync(url, cancellationToken).ConfigureAwait(false);
			int status = (int) response.StatusCode;
			if (((status != 429) && (status < 500)) || (attempt >= 2)) {
				return response;
			}
			response.Dispose();
			await Task.Delay(1500 * (attempt + 1), cancellationToken).ConfigureAwait(false);
		}
	}

	private static string XmlValue(string xml, string tag) {
		Match match = Regex.Match(xml, "<" + tag + @">\s*(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?\s*</" + tag + ">", RegexOptions.IgnoreCase | RegexOptions.Singleline);
		return match.Success ? match.Groups[1].Value.Trim() : string.Empty;
	}

	private static Bot? FindConnectedBot(Bot? requestingBot) {
		if ((requestingBot != null) && requestingBot.IsConnectedAndLoggedOn) {
			return requestingBot;
		}
		IReadOnlyDictionary<string, Bot>? bots = Bot.BotsReadOnly;
		if (bots == null) {
			return null;
		}
		foreach (Bot bot in bots.Values) {
			if (bot.IsConnectedAndLoggedOn) {
				return bot;
			}
		}
		return null;
	}

	private static bool TryParseSteamID(string? value, out string steamid) {
		steamid = string.Empty;
		string text = (value ?? string.Empty).Trim();
		if (!Regex.IsMatch(text, @"^\d{17}$")) {
			return false;
		}
		steamid = text;
		return true;
	}

	private sealed class CachedInventory {
		[JsonPropertyName("steamid")]
		public string SteamID { get; set; } = string.Empty;

		[JsonPropertyName("status")]
		public string Status { get; set; } = "ok";

		[JsonPropertyName("total")]
		public int Total { get; set; }

		[JsonPropertyName("time")]
		public long Time { get; set; }

		[JsonPropertyName("cached")]
		public bool Cached { get; set; }

		[JsonPropertyName("message")]
		public string Message { get; set; } = string.Empty;

		[JsonPropertyName("assets")]
		public List<CachedItem> Assets { get; set; } = [];
	}

	private sealed class CachedItem {
		[JsonPropertyName("id")]
		public string Id { get; set; } = string.Empty;

		[JsonPropertyName("name")]
		public string Name { get; set; } = string.Empty;

		[JsonPropertyName("type")]
		public string Type { get; set; } = string.Empty;

		[JsonPropertyName("realAppId")]
		public string RealAppId { get; set; } = string.Empty;

		[JsonPropertyName("tradable")]
		public bool Tradable { get; set; }

		[JsonPropertyName("event")]
		public bool Event { get; set; }

		[JsonPropertyName("icon")]
		public string Icon { get; set; } = string.Empty;
	}

	private sealed class ProfileInfo {
		[JsonPropertyName("privacy")]
		public string Privacy { get; set; } = string.Empty;

		[JsonPropertyName("tradeBan")]
		public string TradeBan { get; set; } = string.Empty;

		[JsonPropertyName("limited")]
		public int Limited { get; set; }

		[JsonPropertyName("vac")]
		public int Vac { get; set; }

		[JsonPropertyName("error")]
		public string Error { get; set; } = string.Empty;
	}
}
