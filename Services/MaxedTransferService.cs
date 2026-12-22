using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;
using ArchiSteamFarm.Steam;
using ArchiSteamFarm.Steam.Data;
using ArchiSteamFarm.Web.Responses;
using SteamKit2;

namespace MonkeyTransferPlugin.Services;

public sealed class MaxedTransferService {
	public const string MaxedTransferCommand = "maxedtransfer";
	public const string MaxedInfoCommand = "mktmaxedinfo";
	private const uint MaxedBadgeLevel = 5;
	private const int MaxCardsPerOffer = BatchingService.SafeBatchLimit;
	private static readonly HttpClient ProfileHttpClient = CreateProfileHttpClient();
	private static readonly Regex BadgeRowRegex = new(@"<div id=""badge_gamebadge_(?<appid>\d+)_\d+_\d+""(?<body>.*?)(?=<div id=""badge_gamebadge_|<div id=""badge_badge_|<div class=""profile_badges_footer|$)", RegexOptions.Singleline | RegexOptions.CultureInvariant, TimeSpan.FromSeconds(2));
	private static readonly Regex LevelFiveRegex = new(@"\bLevel\s+5\b", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1));

	public static MaxedTransferService Instance { get; } = new();

	private MaxedTransferService() { }

	public async Task<string?> HandleMaxedTransferAsync(Bot requestingBot, EBotUserAccess access, IReadOnlyList<string> args) {
		ArgumentNullException.ThrowIfNull(requestingBot);
		ArgumentNullException.ThrowIfNull(args);

		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? requestingBot.Commands.FormatBotResponse($"Access denied. {MaxedTransferCommand} requires Master access.") : null;
		}

		if (args.Count is < 2 or > 3) {
			return requestingBot.Commands.FormatBotResponse($"Usage: {MaxedTransferCommand} BotA BotB or {MaxedTransferCommand} BotB");
		}

		Bot? sourceBot = args.Count == 3 ? Bot.GetBot(args[1]) : requestingBot;
		string targetName = args[^1];
		Bot? targetBot = Bot.GetBot(targetName);

		if (sourceBot == null) {
			return requestingBot.Commands.FormatBotResponse($"Source bot {args[1]} is not a bot registered in ASF.");
		}

		if (targetBot == null) {
			return requestingBot.Commands.FormatBotResponse($"Target bot {targetName} is not a bot registered in ASF. Transfers are only allowed within your own ASF botnet.");
		}

		if (ReferenceEquals(sourceBot, targetBot)) {
			return requestingBot.Commands.FormatBotResponse("Source and target bots must be different.");
		}

		if (!sourceBot.IsConnectedAndLoggedOn || !targetBot.IsConnectedAndLoggedOn) {
			return requestingBot.Commands.FormatBotResponse("Both bots must be connected and logged on before transferring items.");
		}

		HashSet<uint> maxedAppIDs;

		try {
			maxedAppIDs = await GetMaxedBadgeAppIDsAsync(sourceBot).ConfigureAwait(false);
		} catch (Exception exception) {
			sourceBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to fetch {sourceBot.BotName}'s badge levels: {exception.Message}");
		}

		List<Asset> cards;

		try {
			cards = await GetMaxedCardsAsync(sourceBot, maxedAppIDs).ConfigureAwait(false);
		} catch (Exception exception) {
			sourceBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to fetch {sourceBot.BotName}'s inventory: {exception.Message}");
		}

		if (cards.Count == 0) {
			return requestingBot.Commands.FormatBotResponse($"No tradable non-foil trading cards from level {MaxedBadgeLevel} badges found on {sourceBot.BotName}; nothing was sent.");
		}

		int skippedCount = Math.Max(0, cards.Count - MaxCardsPerOffer);

		if (skippedCount > 0) {
			cards = cards.GetRange(0, MaxCardsPerOffer);
		}

		string? tradeToken;

		try {
			tradeToken = await targetBot.ArchiHandler.GetTradeToken().ConfigureAwait(false);
		} catch (Exception exception) {
			targetBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to fetch {targetBot.BotName}'s trade token: {exception.Message}");
		}

		try {
			(bool success, HashSet<ulong>? offerIds, HashSet<ulong>? mobileOffersRequiringApproval) = await sourceBot.ArchiWebHandler.SendTradeOffer(targetBot.SteamID, itemsToGive: cards, token: string.IsNullOrEmpty(tradeToken) ? null : tradeToken, customMessage: $"Monkey Business {MaxedTransferCommand}", forcedSingleOffer: true, itemsPerTrade: MaxCardsPerOffer).ConfigureAwait(false);

			if (!success) {
				return requestingBot.Commands.FormatBotResponse($"Failed to send the trade offer from {sourceBot.BotName} to {targetBot.BotName}. Steam may be rate limiting or restricting trades; try again later.");
			}

			string confirmationSuffix = string.Empty;

			if ((mobileOffersRequiringApproval != null) && (mobileOffersRequiringApproval.Count > 0)) {
				if (sourceBot.HasMobileAuthenticator) {
					(bool confirmed, _, string message) = await sourceBot.Actions.HandleTwoFactorAuthenticationConfirmations(true, EMobileConfirmationType.Trade, mobileOffersRequiringApproval, true).ConfigureAwait(false);
					confirmationSuffix = confirmed ? " Trade confirmed." : $" Trade confirmation failed: {message}";
				} else {
					confirmationSuffix = $" Mobile approval required for: {string.Join(", ", mobileOffersRequiringApproval)}.";
				}
			}

			string remainingSuffix = skippedCount > 0 ? $" Surplus: {skippedCount} card(s) remain from maxed badges; run the command again to send them." : string.Empty;

			return requestingBot.Commands.FormatBotResponse($"Sent {cards.Count} card(s) from {sourceBot.BotName} to {targetBot.BotName}. Trade offer: {(offerIds != null && offerIds.Count > 0 ? string.Join(", ", offerIds) : "created without retrievable ID")}.{confirmationSuffix}{remainingSuffix}");
		} catch (Exception exception) {
			sourceBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to send the trade offer: {exception.Message}");
		}
	}

	public async Task<string?> HandleMaxedInfoAsync(Bot requestingBot, EBotUserAccess access, IReadOnlyList<string> args) {
		ArgumentNullException.ThrowIfNull(requestingBot);
		ArgumentNullException.ThrowIfNull(args);

		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? requestingBot.Commands.FormatBotResponse($"Access denied. {MaxedInfoCommand} requires Master access.") : null;
		}

		if (args.Count != 2) {
			return requestingBot.Commands.FormatBotResponse($"Usage: {MaxedInfoCommand} BotA");
		}

		Bot? sourceBot = Bot.GetBot(args[1]);

		if (sourceBot == null) {
			return requestingBot.Commands.FormatBotResponse($"Source bot {args[1]} is not a bot registered in ASF.");
		}

		if (!sourceBot.IsConnectedAndLoggedOn) {
			return requestingBot.Commands.FormatBotResponse($"{sourceBot.BotName} must be connected and logged on before reading its badges.");
		}

		try {
			HashSet<uint> maxedAppIDs = await GetMaxedBadgeAppIDsAsync(sourceBot).ConfigureAwait(false);
			List<Asset> cards = await GetMaxedCardsAsync(sourceBot, maxedAppIDs).ConfigureAwait(false);
			string json = JsonSerializer.Serialize(new MaxedInfoPayload(sourceBot.BotName, maxedAppIDs.Count, cards.Count, MaxCardsPerOffer));
			string payload = Convert.ToBase64String(Encoding.UTF8.GetBytes(json));
			return requestingBot.Commands.FormatBotResponse($"MBMAXEDINFO:{payload}");
		} catch (Exception exception) {
			sourceBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to fetch {sourceBot.BotName}'s badge levels: {exception.Message}");
		}
	}

	private static async Task<List<Asset>> GetMaxedCardsAsync(Bot sourceBot, HashSet<uint> maxedAppIDs) {
		List<Asset> cards = [];

		await foreach (Asset asset in sourceBot.ArchiHandler.GetMyInventoryAsync(Asset.SteamAppID, Asset.SteamCommunityContextID, tradableOnly: true)) {
			if ((asset.AppID == Asset.SteamAppID) && (asset.ContextID == Asset.SteamCommunityContextID) && asset.Tradable && (asset.Type == EAssetType.TradingCard) && maxedAppIDs.Contains(asset.RealAppID)) {
				cards.Add(new Asset(asset.AppID, asset.ContextID, asset.ClassID, asset.Amount, asset.Description?.DeepClone(), asset.AssetID, asset.InstanceID));
			}
		}

		return cards;
	}

	private static async Task<HashSet<uint>> GetMaxedBadgeAppIDsAsync(Bot bot) {
		ObjectResponse<BadgesResponse>? response = null;

		if (!string.IsNullOrEmpty(bot.AccessToken)) {
			Uri request = new($"https://api.steampowered.com/IPlayerService/GetBadges/v1/?access_token={Uri.EscapeDataString(bot.AccessToken)}&steamid={bot.SteamID}");
			response = await bot.ArchiWebHandler.UrlGetToJsonObjectWithSession<BadgesResponse>(request).ConfigureAwait(false);
		}

		if (response?.Content?.Response?.Badges != null) {
			return [.. response.Content.Response.Badges.Where(static badge => (badge.AppID != 0) && (badge.BorderColor == 0) && (badge.Level >= MaxedBadgeLevel)).Select(static badge => badge.AppID)];
		}

		HashSet<uint>? fromProfile = await GetMaxedBadgeAppIDsFromProfilePageAsync(bot).ConfigureAwait(false);

		if (fromProfile != null) {
			return fromProfile;
		}

		throw new InvalidOperationException(response == null
			? "Steam did not answer the badge request. Check the ASF log for network or rate limit errors, then try again."
			: "Steam returned no badge data. Make sure the source bot's Steam profile and game details are public, then try again.");
	}

	private static async Task<HashSet<uint>?> GetMaxedBadgeAppIDsFromProfilePageAsync(Bot bot) {
		try {
			Uri page = new($"https://steamcommunity.com/profiles/{bot.SteamID}/badges/?l=english");
			using HttpResponseMessage response = await ProfileHttpClient.GetAsync(page).ConfigureAwait(false);

			if (!response.IsSuccessStatusCode) {
				return null;
			}

			string html = await response.Content.ReadAsStringAsync().ConfigureAwait(false);

			if (string.IsNullOrEmpty(html) || !html.Contains("badge_row", StringComparison.Ordinal)) {
				return null;
			}

			HashSet<uint> maxed = [];

			foreach (Match match in BadgeRowRegex.Matches(html)) {
				string block = match.Value;

				if (!LevelFiveRegex.IsMatch(block) || block.Contains("border=1", StringComparison.OrdinalIgnoreCase)) {
					continue;
				}

				if (uint.TryParse(match.Groups["appid"].Value, out uint appId) && (appId != 0)) {
					maxed.Add(appId);
				}
			}

			return maxed;
		} catch (Exception exception) {
			bot.ArchiLogger.LogGenericWarningException(exception);
			return null;
		}
	}

	private static HttpClient CreateProfileHttpClient() {
		HttpClient client = new(new SocketsHttpHandler { AutomaticDecompression = System.Net.DecompressionMethods.All }) {
			Timeout = TimeSpan.FromSeconds(30)
		};
		client.DefaultRequestHeaders.UserAgent.ParseAdd("Mozilla/5.0 (compatible; MonkeyTransferPlugin/3.4.6)");
		return client;
	}

	private sealed record MaxedInfoPayload(string BotName, int MaxedBadges, int Cards, int BatchLimit);

	private sealed class BadgesResponse {
		[JsonInclude]
		[JsonPropertyName("response")]
		public BadgesData? Response { get; private init; }
	}

	private sealed class BadgesData {
		[JsonInclude]
		[JsonPropertyName("badges")]
		public List<BadgeEntry>? Badges { get; private init; }
	}

	private sealed class BadgeEntry {
		[JsonInclude]
		[JsonPropertyName("appid")]
		public uint AppID { get; private init; }

		[JsonInclude]
		[JsonPropertyName("border_color")]
		public uint BorderColor { get; private init; }

		[JsonInclude]
		[JsonPropertyName("level")]
		public uint Level { get; private init; }
	}
}
