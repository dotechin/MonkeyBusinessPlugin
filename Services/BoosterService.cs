using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using ArchiSteamFarm.Core;
using ArchiSteamFarm.Steam;
using ArchiSteamFarm.Steam.Data;
using ArchiSteamFarm.Steam.Integration;
using ArchiSteamFarm.Web.Responses;
using SteamKit2;
using MonkeyBusinessPlugin.Models;

namespace MonkeyBusinessPlugin.Services;

public sealed class BoosterService {
	public const string BoosterInfoCommand = "mktboosterinfo";
	public const string BoosterCommand = "mktbooster";
	public const string BoosterGemsCommand = "mktboostergems";
	public const string BoosterAutoCommand = "mktboosterauto";
	public const string BoosterAutoAddCommand = "mktboosterautoadd";
	public const string BoosterAutoRemoveCommand = "mktboosterautoremove";
	public const string BoosterShareCommand = "mktboostershare";
	public const int AutoCraftIntervalMinutes = 5;

	private const ulong GemsClassID = 667924416;
	private const ulong SackOfGemsClassID = 667933237;
	private const uint MaxCraftCount = 100;
	private const int BoosterCooldownHours = 24;
	private const int TradabilityTradable = 1;
	private const int TradabilityDefault = 2;
	private const int TradabilityUntradable = 3;
	private static readonly TimeSpan GemSharePendingTimeout = TimeSpan.FromHours(1);

	private static readonly Regex GooAmountRegex = new(@"parseFloat\s*\(\s*""(\d+)""", RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1));
	private static readonly Regex BoosterListRegex = new(@"\[\{""[\s\S]*?}]", RegexOptions.CultureInvariant, TimeSpan.FromSeconds(2));
	private static readonly string[] AvailableAtFormats = [
		"MMM d @ h:mmtt", "MMM d, yyyy @ h:mmtt", "d MMM @ h:mmtt", "d MMM, yyyy @ h:mmtt"
	];

	public static BoosterService Instance { get; } = new();

	private readonly BoosterAutoCraftService autoCraftService;
	private readonly InventoryService inventoryService = new();
	private readonly SemaphoreSlim autoCraftRunGate = new(1, 1);
	private int autoCraftSchedulerStarted;

	private BoosterService() {
		string? pluginDirectory = Path.GetDirectoryName(typeof(MonkeyBusinessPlugin).Assembly.Location);
		pluginDirectory = string.IsNullOrEmpty(pluginDirectory) ? AppContext.BaseDirectory : pluginDirectory;
		Directory.CreateDirectory(pluginDirectory);
		autoCraftService = new BoosterAutoCraftService(Path.Combine(pluginDirectory, "booster-auto.json"));
	}

	public async Task<string?> HandleBoosterInfoAsync(Bot requestingBot, EBotUserAccess access, IReadOnlyList<string> args) {
		ArgumentNullException.ThrowIfNull(requestingBot);
		ArgumentNullException.ThrowIfNull(args);

		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? requestingBot.Commands.FormatBotResponse($"Access denied. {BoosterInfoCommand} requires Master access.") : null;
		}

		if (args.Count != 2) {
			return requestingBot.Commands.FormatBotResponse($"Usage: {BoosterInfoCommand} <bot>");
		}

		Bot? targetBot = Bot.GetBot(args[1]);

		if (targetBot == null) {
			return requestingBot.Commands.FormatBotResponse($"Bot {args[1]} is not a bot registered in ASF.");
		}

		if (!targetBot.IsConnectedAndLoggedOn) {
			return requestingBot.Commands.FormatBotResponse($"{targetBot.BotName} must be connected and logged on before reading boosters.");
		}

		try {
			BoosterInventory inventory = await ReadBoosterInventoryAsync(targetBot).ConfigureAwait(false);
			BoosterPage page = await ReadBoosterPageAsync(targetBot).ConfigureAwait(false);
			BoosterAutoCraftConfiguration autoConfiguration = autoCraftService.Load();
			List<BoosterAutoCraftRule> autoRules = autoConfiguration.Rules
				.Where(rule => rule.BotName.Equals(targetBot.BotName, StringComparison.OrdinalIgnoreCase))
				.OrderBy(static rule => rule.Name, StringComparer.OrdinalIgnoreCase)
				.ThenBy(static rule => rule.AppID)
				.ToList();

			var payload = new {
				BotName = targetBot.BotName,
				Gems = page.TotalGems,
				TradableGems = page.TradableGems,
				UntradableGems = page.UntradableGems,
				Sacks = inventory.Sacks,
				TradableSacks = inventory.TradableSacks,
				Boosters = inventory.Boosters.Select(static booster => new {
					booster.AppID,
					booster.Name,
					booster.Count,
					booster.Tradable,
					booster.Marketable
				}).ToList(),
				Entries = page.Entries.Select(static entry => new {
					entry.AppID,
					entry.Name,
					entry.Series,
					entry.Price,
					entry.Unavailable,
					entry.AvailableAt,
					entry.AvailableAtUnix
				}).ToList(),
				AutoEnabled = autoRules.Any(static rule => rule.Enabled),
				GemSharingEnabled = autoConfiguration.GemSharing.Any(setting => setting.Enabled && setting.BotName.Equals(targetBot.BotName, StringComparison.OrdinalIgnoreCase)),
				AutoIntervalMinutes = AutoCraftIntervalMinutes,
				AutoRules = autoRules.Select(static rule => new {
					rule.AppID,
					rule.Name,
					rule.Enabled,
					rule.LastResult,
					rule.CraftedCount,
					LastCraftedAt = rule.LastCraftedAt?.ToUnixTimeSeconds(),
					LastCheckedAt = rule.LastCheckedAt?.ToUnixTimeSeconds(),
					CooldownUntil = rule.CooldownUntil?.ToUnixTimeSeconds()
				}).ToList()
			};

			string json = JsonSerializer.Serialize(payload);
			return requestingBot.Commands.FormatBotResponse($"MBBOOSTER:{Convert.ToBase64String(Encoding.UTF8.GetBytes(json))}");
		} catch (Exception exception) {
			targetBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to read boosters for {targetBot.BotName}: {exception.Message}");
		}
	}

	public async Task<string?> HandleBoosterAsync(Bot requestingBot, EBotUserAccess access, IReadOnlyList<string> args) {
		ArgumentNullException.ThrowIfNull(requestingBot);
		ArgumentNullException.ThrowIfNull(args);

		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? requestingBot.Commands.FormatBotResponse($"Access denied. {BoosterCommand} requires Master access.") : null;
		}

		if (args.Count is < 3 or > 4) {
			return requestingBot.Commands.FormatBotResponse($"Usage: {BoosterCommand} <bot> <appID> [count]");
		}

		Bot? targetBot = Bot.GetBot(args[1]);

		if (targetBot == null) {
			return requestingBot.Commands.FormatBotResponse($"Bot {args[1]} is not a bot registered in ASF.");
		}

		if (!targetBot.IsConnectedAndLoggedOn) {
			return requestingBot.Commands.FormatBotResponse($"{targetBot.BotName} must be connected and logged on before crafting booster packs.");
		}

		if (!uint.TryParse(args[2], NumberStyles.None, CultureInfo.InvariantCulture, out uint appID) || (appID == 0)) {
			return requestingBot.Commands.FormatBotResponse("The game ID must be a positive number.");
		}

		uint count = 1;

		if (args.Count == 4) {
			if (!uint.TryParse(args[3], NumberStyles.None, CultureInfo.InvariantCulture, out count) || (count == 0)) {
				return requestingBot.Commands.FormatBotResponse("The count must be a positive number.");
			}

			if (count > MaxCraftCount) {
				return requestingBot.Commands.FormatBotResponse($"The count can be at most {MaxCraftCount}.");
			}
		}

		try {
			BoosterPage page = await ReadBoosterPageAsync(targetBot).ConfigureAwait(false);
			BoosterEntry? entry = page.Entries.FirstOrDefault(candidate => candidate.AppID == appID);

			if (entry == null) {
				return requestingBot.Commands.FormatBotResponse($"{targetBot.BotName} cannot craft booster packs for app {appID} right now.");
			}

			if (entry.Unavailable) {
				string when = string.IsNullOrEmpty(entry.AvailableAt) ? "later" : $"again at {entry.AvailableAt}";
				return requestingBot.Commands.FormatBotResponse($"Booster packs for {entry.Name} (app {appID}) are not available on {targetBot.BotName} now. Try {when}.");
			}

			uint totalGems = page.TotalGems;
			uint tradableGems = page.TradableGems;
			uint untradableGems = page.UntradableGems;
			uint crafted = 0;
			string error = string.Empty;
			bool shareEnabled = autoCraftService.GetGemSharingSetting(targetBot.BotName)?.Enabled == true;

			if (shareEnabled && (totalGems >= entry.Price)) {
				autoCraftService.ClearPendingGemShare(targetBot.BotName);
			}

			for (uint index = 0; index < count; index++) {
				if (totalGems < entry.Price) {
					uint missing = entry.Price - totalGems;

					if (shareEnabled) {
						DateTimeOffset shareNow = DateTimeOffset.UtcNow;
						BoosterGemSharingSetting? shareSetting = autoCraftService.GetGemSharingSetting(targetBot.BotName);

						if (HasPendingGemShare(shareSetting, shareNow)) {
							return requestingBot.Commands.FormatBotResponse($"Not enough gems: a pack costs {entry.Price} and {targetBot.BotName} has {totalGems}. A share of {shareSetting!.PendingAmount} gems from {shareSetting.PendingFromBot} is pending. Try again after the trade is accepted.");
						}

						GemShareOutcome share = await TryShareGemsAsync(targetBot, missing).ConfigureAwait(false);

						if (share.Success) {
							autoCraftService.SetPendingGemShare(targetBot.BotName, share.DonorName, missing, shareNow.Add(GemSharePendingTimeout));
							return requestingBot.Commands.FormatBotResponse($"Shared {missing} gems from {share.DonorName} to {targetBot.BotName} for {entry.Name} (app {entry.AppID}). {targetBot.BotName} has {totalGems} of {entry.Price} gems. Click Craft again after the trade is accepted.{share.Detail}");
						}

						error = $"Not enough gems: a pack costs {entry.Price} and {targetBot.BotName} has {totalGems}. Could not share {missing} gems: {share.Detail}";
						break;
					}

					error = $"Not enough gems: a pack costs {entry.Price} and {targetBot.BotName} has {totalGems}.";
					break;
				}

				int preference = (untradableGems > 0)
					? (tradableGems >= entry.Price ? TradabilityTradable : TradabilityUntradable)
					: TradabilityDefault;

				CraftOutcome outcome = await CraftBoosterAsync(targetBot, entry, preference).ConfigureAwait(false);

				if (!outcome.Success) {
					error = outcome.Error;
					break;
				}

				crafted++;

				if (outcome.HasBalances && ((outcome.TotalGems > 0) || (totalGems == entry.Price))) {
					totalGems = outcome.TotalGems;
					tradableGems = outcome.TradableGems;
					untradableGems = outcome.UntradableGems;
					continue;
				}

				/* Steam sometimes reports 0 gems right after a craft. Subtract the
				   price here, so the next pack still has a correct gem count. */
				totalGems = totalGems >= entry.Price ? totalGems - entry.Price : 0;

				ApplyCraftCost(entry.Price, preference, ref tradableGems, ref untradableGems);
			}

			if (crafted == 0) {
				return requestingBot.Commands.FormatBotResponse(string.IsNullOrEmpty(error) ? "No booster pack was crafted." : error);
			}

			autoCraftService.ClearPendingGemShare(targetBot.BotName);
			DateTimeOffset cooldownUntil = DateTimeOffset.UtcNow.AddHours(BoosterCooldownHours);
			autoCraftService.SetCooldown(targetBot.BotName, entry.AppID, cooldownUntil);
			string message = $"Crafted {crafted} booster pack(s) for {entry.Name} (app {entry.AppID}) on {targetBot.BotName}. Gems left: {totalGems}. Next craft for this game is after {FormatTime(cooldownUntil)}.";

			if (crafted < count) {
				message += $" Stopped after {crafted} of {count}: {error}";
			}

			return requestingBot.Commands.FormatBotResponse(message);
		} catch (Exception exception) {
			targetBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to craft the booster pack: {exception.Message}");
		}
	}

	public async Task<string?> HandleBoosterGemsAsync(Bot requestingBot, EBotUserAccess access, IReadOnlyList<string> args) {
		ArgumentNullException.ThrowIfNull(requestingBot);
		ArgumentNullException.ThrowIfNull(args);

		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? requestingBot.Commands.FormatBotResponse($"Access denied. {BoosterGemsCommand} requires Master access.") : null;
		}

		if (args.Count != 3) {
			return requestingBot.Commands.FormatBotResponse($"Usage: {BoosterGemsCommand} <bot> <pack|unpack>");
		}

		string mode = args[2].ToLowerInvariant();

		if (mode is not ("pack" or "unpack")) {
			return requestingBot.Commands.FormatBotResponse($"Usage: {BoosterGemsCommand} <bot> <pack|unpack>");
		}

		Bot? targetBot = Bot.GetBot(args[1]);

		if (targetBot == null) {
			return requestingBot.Commands.FormatBotResponse($"Bot {args[1]} is not a bot registered in ASF.");
		}

		if (!targetBot.IsConnectedAndLoggedOn) {
			return requestingBot.Commands.FormatBotResponse($"{targetBot.BotName} must be connected and logged on before changing gems.");
		}

		try {
			List<Asset> items = [];

			await foreach (Asset asset in targetBot.ArchiHandler.GetMyInventoryAsync(Asset.SteamAppID, Asset.SteamCommunityContextID).ConfigureAwait(false)) {
				if ((asset.AppID != Asset.SteamAppID) || (asset.ContextID != Asset.SteamCommunityContextID)) {
					continue;
				}

				if (mode == "unpack") {
					if (asset.ClassID == SackOfGemsClassID) {
						items.Add(asset);
					}
				} else if ((asset.ClassID == GemsClassID) && (asset.Amount >= 1000)) {
					items.Add(asset);
				}
			}

			if (items.Count == 0) {
				return requestingBot.Commands.FormatBotResponse(mode == "unpack"
					? $"No sacks of gems found on {targetBot.BotName}."
					: $"No gem stacks of 1000 or more found on {targetBot.BotName}.");
			}

			int done = 0;
			int failed = 0;
			uint gemCount = 0;
			uint sackCount = 0;
			string lastError = string.Empty;

			foreach (Asset asset in items) {
				(bool success, string error) = await ExchangeGooAsync(targetBot, asset, mode == "unpack").ConfigureAwait(false);

				if (success) {
					done++;

					if (mode == "unpack") {
						sackCount += asset.Amount;
						gemCount += asset.Amount * 1000;
					} else {
						uint rounded = asset.Amount - (asset.Amount % 1000);
						gemCount += rounded;
						sackCount += rounded / 1000;
					}
				} else {
					failed++;
					lastError = error;
				}
			}

			if (done == 0) {
				return requestingBot.Commands.FormatBotResponse(string.IsNullOrEmpty(lastError) ? "Steam did not exchange any gems." : $"Steam did not exchange the gems: {lastError}");
			}

			string summary = mode == "unpack"
				? $"Unpacked {sackCount} sack(s) into {gemCount} gems on {targetBot.BotName}."
				: $"Packed {gemCount} gems into {sackCount} sack(s) on {targetBot.BotName}.";

			if (failed > 0) {
				summary += $" {failed} stack(s) failed: {lastError}";
			}

			return requestingBot.Commands.FormatBotResponse(summary);
		} catch (Exception exception) {
			targetBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to exchange gems: {exception.Message}");
		}
	}

	public async Task<string?> HandleBoosterAutoAsync(Bot requestingBot, EBotUserAccess access, IReadOnlyList<string> args) {
		ArgumentNullException.ThrowIfNull(requestingBot);
		ArgumentNullException.ThrowIfNull(args);

		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? requestingBot.Commands.FormatBotResponse($"Access denied. {BoosterAutoCommand} commands require Master access.") : null;
		}

		string command = args[0].ToLowerInvariant();

		if (command == BoosterAutoCommand) {
			if ((args.Count != 3) || (args[2].ToLowerInvariant() is not ("on" or "off"))) {
				return requestingBot.Commands.FormatBotResponse($"Usage: {BoosterAutoCommand} <bot> <on|off>");
			}

			Bot? targetBot = Bot.GetBot(args[1]);

			if (targetBot == null) {
				return requestingBot.Commands.FormatBotResponse($"Bot {args[1]} is not a bot registered in ASF.");
			}

			bool enabled = args[2].Equals("on", StringComparison.OrdinalIgnoreCase);

			if (!autoCraftService.SetBotEnabled(targetBot.BotName, enabled)) {
				return requestingBot.Commands.FormatBotResponse($"The auto-craft queue is empty for {targetBot.BotName}. Add a game first with {BoosterAutoAddCommand}.");
			}

			return requestingBot.Commands.FormatBotResponse(enabled
				? $"Auto-craft is on for {targetBot.BotName}. The plugin checks the queue every {AutoCraftIntervalMinutes} minutes and crafts one pack per selected game when gems are enough."
				: $"Auto-craft is off for {targetBot.BotName}. Selected games stay in the queue.");
		}

		if (command == BoosterShareCommand) {
			if ((args.Count != 3) || (args[2].ToLowerInvariant() is not ("on" or "off"))) {
				return requestingBot.Commands.FormatBotResponse($"Usage: {BoosterShareCommand} <bot> <on|off>");
			}

			Bot? targetBot = Bot.GetBot(args[1]);

			if (targetBot == null) {
				return requestingBot.Commands.FormatBotResponse($"Bot {args[1]} is not a bot registered in ASF.");
			}

			bool enabled = args[2].Equals("on", StringComparison.OrdinalIgnoreCase);
			autoCraftService.SetGemSharingEnabled(targetBot.BotName, enabled);

			return requestingBot.Commands.FormatBotResponse(enabled
				? $"Gem sharing is on for {targetBot.BotName}. If gems are low, the missing amount for one pack is shared from another bot."
				: $"Gem sharing is off for {targetBot.BotName}.");
		}

		if (command is not (BoosterAutoAddCommand or BoosterAutoRemoveCommand)) {
			return requestingBot.Commands.FormatBotResponse($"Usage: {BoosterAutoAddCommand} <bot> <appID> or {BoosterAutoRemoveCommand} <bot> <appID>");
		}

		if (args.Count != 3) {
			return requestingBot.Commands.FormatBotResponse($"Usage: {command} <bot> <appID>");
		}

		Bot? bot = Bot.GetBot(args[1]);

		if (bot == null) {
			return requestingBot.Commands.FormatBotResponse($"Bot {args[1]} is not a bot registered in ASF.");
		}

		if (!uint.TryParse(args[2], NumberStyles.None, CultureInfo.InvariantCulture, out uint appID) || (appID == 0)) {
			return requestingBot.Commands.FormatBotResponse("The game ID must be a positive number.");
		}

		if (command == BoosterAutoRemoveCommand) {
			if (!autoCraftService.RemoveRule(bot.BotName, appID)) {
				return requestingBot.Commands.FormatBotResponse($"App {appID} is not in the auto-craft queue for {bot.BotName}.");
			}

			return requestingBot.Commands.FormatBotResponse($"Removed app {appID} from the auto-craft queue for {bot.BotName}.");
		}

		if (!bot.IsConnectedAndLoggedOn) {
			return requestingBot.Commands.FormatBotResponse($"{bot.BotName} must be connected and logged on before adding an auto-craft game.");
		}

		try {
			BoosterPage page = await ReadBoosterPageAsync(bot).ConfigureAwait(false);
			BoosterEntry? entry = page.Entries.FirstOrDefault(candidate => candidate.AppID == appID);

			if (entry == null) {
				return requestingBot.Commands.FormatBotResponse($"{bot.BotName} cannot craft booster packs for app {appID} right now.");
			}

			if (entry.Unavailable) {
				string when = string.IsNullOrEmpty(entry.AvailableAt) ? "later" : $"again at {entry.AvailableAt}";
				return requestingBot.Commands.FormatBotResponse($"Booster packs for {entry.Name} (app {appID}) are not available on {bot.BotName} now. Try {when}.");
			}

			(bool added, bool botEnabled) = autoCraftService.AddRule(bot.BotName, appID, entry.Name);
			string state = botEnabled ? "Auto-craft is on for this bot." : $"Auto-craft is off for this bot. Turn it on with {BoosterAutoCommand} {bot.BotName} on.";

			return requestingBot.Commands.FormatBotResponse(added
				? $"Added {entry.Name} (app {appID}) to the auto-craft queue for {bot.BotName}. {state}"
				: $"{entry.Name} (app {appID}) is already in the auto-craft queue for {bot.BotName}. {state}");
		} catch (Exception exception) {
			bot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to add app {appID} to the auto-craft queue: {exception.Message}");
		}
	}

	internal void StartAutoCraftScheduler() {
		if (Interlocked.Exchange(ref autoCraftSchedulerStarted, 1) != 0) {
			return;
		}

		_ = AutoCraftSchedulerLoopAsync();
	}

	private async Task AutoCraftSchedulerLoopAsync() {
		using PeriodicTimer timer = new(TimeSpan.FromMinutes(AutoCraftIntervalMinutes));
		try {
			while (await timer.WaitForNextTickAsync().ConfigureAwait(false)) {
				try {
					await RunAutoCraftAsync().ConfigureAwait(false);
				} catch (Exception exception) {
					ASF.ArchiLogger.LogGenericWarningException(exception);
				}
			}
		} catch (OperationCanceledException) { }
	}

	internal async Task RunAutoCraftAsync() {
		if (!await autoCraftRunGate.WaitAsync(0).ConfigureAwait(false)) {
			return;
		}

		try {
			BoosterAutoCraftConfiguration configuration = autoCraftService.Load();
			List<IGrouping<string, BoosterAutoCraftRule>> groups = configuration.Rules
				.Where(static rule => rule.Enabled)
				.GroupBy(static rule => rule.BotName, StringComparer.OrdinalIgnoreCase)
				.ToList();

			foreach (IGrouping<string, BoosterAutoCraftRule> group in groups) {
				string botName = group.First().BotName;
				DateTimeOffset now = DateTimeOffset.UtcNow;
				List<BoosterAutoCraftUpdate> updates = [];
				Bot? bot = Bot.GetBot(botName);
				BoosterGemSharingSetting? shareSetting = configuration.GemSharing.FirstOrDefault(setting => setting.BotName.Equals(botName, StringComparison.OrdinalIgnoreCase));
				bool shareEnabled = shareSetting?.Enabled == true;
				bool sharePending = HasPendingGemShare(shareSetting, now);
				string pendingFrom = sharePending ? shareSetting!.PendingFromBot : string.Empty;
				uint pendingAmount = sharePending ? shareSetting!.PendingAmount : 0;

				if (bot == null) {
					foreach (BoosterAutoCraftRule rule in group) {
						updates.Add(new BoosterAutoCraftUpdate(rule.AppID, null, "Bot is not registered in ASF.", false, now));
					}

					autoCraftService.RecordRun(botName, updates);
					continue;
				}

				if (!bot.IsConnectedAndLoggedOn) {
					foreach (BoosterAutoCraftRule rule in group) {
						updates.Add(new BoosterAutoCraftUpdate(rule.AppID, null, "Bot is not connected.", false, now));
					}

					autoCraftService.RecordRun(botName, updates);
					continue;
				}

				BoosterPage page;

				try {
					page = await ReadBoosterPageAsync(bot).ConfigureAwait(false);
				} catch (Exception exception) {
					bot.ArchiLogger.LogGenericWarningException(exception);

					foreach (BoosterAutoCraftRule rule in group) {
						updates.Add(new BoosterAutoCraftUpdate(rule.AppID, null, $"Could not read the booster page: {exception.Message}", false, now));
					}

					autoCraftService.RecordRun(botName, updates);
					continue;
				}

				uint totalGems = page.TotalGems;
				uint tradableGems = page.TradableGems;
				uint untradableGems = page.UntradableGems;

				foreach (BoosterAutoCraftRule rule in group) {
					if (rule.CooldownUntil is DateTimeOffset cooldown && (cooldown > now)) {
						updates.Add(new BoosterAutoCraftUpdate(rule.AppID, null, $"Cooldown until {FormatTime(cooldown)}.", false, now));
						continue;
					}

					BoosterEntry? entry = page.Entries.FirstOrDefault(candidate => candidate.AppID == rule.AppID);

					if (entry == null) {
						updates.Add(new BoosterAutoCraftUpdate(rule.AppID, null, "Not on the booster creator list now.", false, now));
						continue;
					}

					if (entry.Unavailable) {
						string when = string.IsNullOrEmpty(entry.AvailableAt) ? "later" : $"again at {entry.AvailableAt}";
						DateTimeOffset? until = (entry.AvailableAtUnix is long unix) && (unix > now.ToUnixTimeSeconds()) ? DateTimeOffset.FromUnixTimeSeconds(unix) : null;
						updates.Add(new BoosterAutoCraftUpdate(rule.AppID, entry.Name, $"Not available now. Try {when}.", false, now, until));
						continue;
					}

					if (totalGems < entry.Price) {
						uint missing = entry.Price - totalGems;

						if (shareEnabled) {
							if (sharePending) {
								updates.Add(new BoosterAutoCraftUpdate(rule.AppID, entry.Name, $"Waiting for gems: share of {pendingAmount} from {pendingFrom} is pending.", false, now));
								continue;
							}

							GemShareOutcome share = await TryShareGemsAsync(bot, missing).ConfigureAwait(false);

							if (share.Success) {
								autoCraftService.SetPendingGemShare(bot.BotName, share.DonorName, missing, now.Add(GemSharePendingTimeout));
								sharePending = true;
								pendingFrom = share.DonorName;
								pendingAmount = missing;
								updates.Add(new BoosterAutoCraftUpdate(rule.AppID, entry.Name, $"Waiting for gems: shared {missing} gems from {share.DonorName}. Craft will run after the trade is accepted.{share.Detail}", false, now));
							} else {
								updates.Add(new BoosterAutoCraftUpdate(rule.AppID, entry.Name, $"Waiting for gems: has {totalGems}, needs {entry.Price}. Could not share {missing} gems: {share.Detail}", false, now));
							}

							continue;
						}

						updates.Add(new BoosterAutoCraftUpdate(rule.AppID, entry.Name, $"Waiting for gems: has {totalGems}, needs {entry.Price}.", false, now));
						continue;
					}

					int preference = (untradableGems > 0)
						? (tradableGems >= entry.Price ? TradabilityTradable : TradabilityUntradable)
						: TradabilityDefault;
					CraftOutcome outcome = await CraftBoosterAsync(bot, entry, preference).ConfigureAwait(false);

					if (!outcome.Success) {
						updates.Add(new BoosterAutoCraftUpdate(rule.AppID, entry.Name, outcome.Error, false, now));
						continue;
					}

					if (outcome.HasBalances && ((outcome.TotalGems > 0) || (totalGems == entry.Price))) {
						totalGems = outcome.TotalGems;
						tradableGems = outcome.TradableGems;
						untradableGems = outcome.UntradableGems;
					} else {
						totalGems = totalGems >= entry.Price ? totalGems - entry.Price : 0;
						ApplyCraftCost(entry.Price, preference, ref tradableGems, ref untradableGems);
					}

					autoCraftService.ClearPendingGemShare(bot.BotName);
					sharePending = false;
					DateTimeOffset nextCraft = now.AddHours(BoosterCooldownHours);
					updates.Add(new BoosterAutoCraftUpdate(rule.AppID, entry.Name, $"Crafted 1 pack. Gems left: {totalGems}. Next craft after {FormatTime(nextCraft)}.", true, now, nextCraft));
					ASF.ArchiLogger.LogGenericInfo($"Monkey Business auto-craft: crafted {entry.Name} (app {entry.AppID}) on {bot.BotName}.");
				}

				autoCraftService.RecordRun(botName, updates);
			}
		} finally {
			autoCraftRunGate.Release();
		}
	}

	private static bool HasPendingGemShare(BoosterGemSharingSetting? setting, DateTimeOffset now) =>
		(setting != null) && !string.IsNullOrEmpty(setting.PendingFromBot) && (setting.PendingAmount > 0) && setting.PendingUntil.HasValue && (setting.PendingUntil.Value > now);

	private async Task<GemShareOutcome> TryShareGemsAsync(Bot targetBot, uint amount) {
		if (!targetBot.IsConnectedAndLoggedOn) {
			return GemShareOutcome.Failed($"{targetBot.BotName} must be connected and logged on.");
		}

		string? tradeToken;

		try {
			tradeToken = await targetBot.ArchiHandler.GetTradeToken().ConfigureAwait(false);
		} catch (Exception exception) {
			targetBot.ArchiLogger.LogGenericWarningException(exception);
			return GemShareOutcome.Failed($"Failed to fetch {targetBot.BotName}'s trade token: {exception.Message}");
		}

		IReadOnlyDictionary<string, Bot>? bots = Bot.BotsReadOnly;

		if (bots == null) {
			return GemShareOutcome.Failed("No ASF bots are loaded.");
		}

		List<GemShareCandidate> candidates = [];

		foreach (Bot donor in bots.Values) {
			if (ReferenceEquals(donor, targetBot) || donor.BotName.Equals(targetBot.BotName, StringComparison.OrdinalIgnoreCase) || !donor.IsConnectedAndLoggedOn) {
				continue;
			}

			try {
				GemTransferSelection selection = await inventoryService.GetGemItemsToTransferAsync(donor, amount).ConfigureAwait(false);

				if (!selection.Success) {
					continue;
				}

				ulong tradableGems = selection.AvailableLoose + (selection.AvailableSacks * 1000UL);
				candidates.Add(new GemShareCandidate(donor, selection.Items, tradableGems));
			} catch (Exception exception) {
				donor.ArchiLogger.LogGenericWarningException(exception);
			}
		}

		if (candidates.Count == 0) {
			return GemShareOutcome.Failed($"No other online bot can send {amount} tradable gems (loose gems and whole 1000-gem sacks).");
		}

		string lastError = string.Empty;

		foreach (GemShareCandidate candidate in candidates.OrderByDescending(static candidate => candidate.TradableGems).ThenBy(static candidate => candidate.Bot.BotName, StringComparer.OrdinalIgnoreCase)) {
			try {
				(bool success, _, HashSet<ulong>? mobileOffersRequiringApproval) = await candidate.Bot.ArchiWebHandler.SendTradeOffer(targetBot.SteamID, itemsToGive: candidate.Items, token: string.IsNullOrEmpty(tradeToken) ? null : tradeToken, customMessage: $"Monkey Business booster gems {amount} from {candidate.Bot.BotName} to {targetBot.BotName}", forcedSingleOffer: true, itemsPerTrade: BatchingService.SafeBatchLimit).ConfigureAwait(false);

				if (!success) {
					lastError = $"{candidate.Bot.BotName} could not send a trade offer.";
					continue;
				}

				string detail = string.Empty;

				if ((mobileOffersRequiringApproval != null) && (mobileOffersRequiringApproval.Count > 0) && candidate.Bot.HasMobileAuthenticator) {
					try {
						(bool confirmed, _, string message) = await candidate.Bot.Actions.HandleTwoFactorAuthenticationConfirmations(true, EMobileConfirmationType.Trade, mobileOffersRequiringApproval, true).ConfigureAwait(false);
						detail = confirmed ? " Trade confirmed." : $" Trade confirmation failed: {message}";
					} catch (Exception exception) {
						candidate.Bot.ArchiLogger.LogGenericWarningException(exception);
						detail = $" Trade confirmation failed: {exception.Message}";
					}
				}

				return GemShareOutcome.Sent(candidate.Bot.BotName, detail);
			} catch (Exception exception) {
				candidate.Bot.ArchiLogger.LogGenericWarningException(exception);
				lastError = exception.Message;
			}
		}

		return GemShareOutcome.Failed(string.IsNullOrEmpty(lastError) ? "No other bot could send the trade offer." : lastError);
	}

	private static string FormatTime(DateTimeOffset value) => value.ToLocalTime().ToString("yyyy-MM-dd HH:mm", CultureInfo.InvariantCulture);

	private static void ApplyCraftCost(uint price, int preference, ref uint tradableGems, ref uint untradableGems) {
		if (preference == TradabilityTradable) {
			tradableGems = tradableGems >= price ? tradableGems - price : 0;
		} else if (preference == TradabilityUntradable) {
			untradableGems = untradableGems >= price ? untradableGems - price : 0;
		} else {
			uint fromTradable = Math.Min(tradableGems, price);
			tradableGems -= fromTradable;
			uint rest = price - fromTradable;
			untradableGems = untradableGems >= rest ? untradableGems - rest : 0;
		}
	}

	private static async Task<BoosterInventory> ReadBoosterInventoryAsync(Bot bot) {
		uint sacks = 0;
		uint tradableSacks = 0;
		Dictionary<string, BoosterPack> packs = [];

		await foreach (Asset asset in bot.ArchiHandler.GetMyInventoryAsync(Asset.SteamAppID, Asset.SteamCommunityContextID).ConfigureAwait(false)) {
			if ((asset.AppID != Asset.SteamAppID) || (asset.ContextID != Asset.SteamCommunityContextID)) {
				continue;
			}

			if (asset.ClassID == SackOfGemsClassID) {
				sacks += asset.Amount;

				if (asset.Tradable) {
					tradableSacks += asset.Amount;
				}

				continue;
			}

			if (asset.Type != EAssetType.BoosterPack) {
				continue;
			}

			string name = asset.Description?.MarketHashName ?? asset.Description?.Name ?? $"App {asset.RealAppID}";
			string key = $"{asset.RealAppID}|{name}|{asset.Tradable}|{asset.Marketable}";

			if (packs.TryGetValue(key, out BoosterPack? existing)) {
				existing.Count += asset.Amount;
			} else {
				packs[key] = new BoosterPack(asset.RealAppID, name, asset.Amount, asset.Tradable, asset.Marketable);
			}
		}

		return new BoosterInventory(sacks, tradableSacks, [.. packs.Values.OrderBy(static booster => booster.Name, StringComparer.OrdinalIgnoreCase)]);
	}

	private static async Task<BoosterPage> ReadBoosterPageAsync(Bot bot) {
		Uri request = new(ArchiWebHandler.SteamCommunityURL, "/tradingcards/boostercreator?l=english");
		HtmlDocumentResponse? page = await bot.ArchiWebHandler.UrlGetToHtmlDocumentWithSession(request).ConfigureAwait(false);
		string html = page?.Content?.Source?.Text ?? string.Empty;

		if (string.IsNullOrEmpty(html)) {
			throw new InvalidOperationException("Steam did not send the booster creator page. Try again later.");
		}

		MatchCollection goo = GooAmountRegex.Matches(html);

		if (goo.Count < 3) {
			throw new InvalidOperationException("Steam did not show the gem balance on the booster creator page.");
		}

		uint totalGems = ParseUInt(goo[0].Groups[1].Value);
		uint tradableGems = ParseUInt(goo[1].Groups[1].Value);
		uint untradableGems = ParseUInt(goo[2].Groups[1].Value);
		List<BoosterEntry> entries = [];
		Match listMatch = BoosterListRegex.Match(html);

		if (listMatch.Success) {
			using JsonDocument document = JsonDocument.Parse(listMatch.Value);

			foreach (JsonElement item in document.RootElement.EnumerateArray()) {
				if (item.ValueKind != JsonValueKind.Object) {
					continue;
				}

				uint appID = ReadUInt(item, "appid");

				if (appID == 0) {
					continue;
				}

				string name = ReadString(item, "name");
				uint series = ReadUInt(item, "series");
				uint price = ReadUInt(item, "price");
				bool unavailable = item.TryGetProperty("unavailable", out JsonElement unavailableElement) && (unavailableElement.ValueKind == JsonValueKind.True);
				string? availableAt = null;
				long? availableAtUnix = null;

				if (item.TryGetProperty("available_at_time", out JsonElement availableElement) && (availableElement.ValueKind == JsonValueKind.String)) {
					availableAt = availableElement.GetString();

					if (!string.IsNullOrEmpty(availableAt) && TryParseAvailableAt(availableAt, out DateTime parsed)) {
						availableAtUnix = new DateTimeOffset(parsed).ToUnixTimeSeconds();
					}
				}

				entries.Add(new BoosterEntry(appID, string.IsNullOrEmpty(name) ? $"App {appID}" : name, series, price, unavailable, availableAt, availableAtUnix));
			}
		}

		return new BoosterPage(totalGems, tradableGems, untradableGems, entries);
	}

	private static async Task<CraftOutcome> CraftBoosterAsync(Bot bot, BoosterEntry entry, int preference) {
		Uri request = new(ArchiWebHandler.SteamCommunityURL, "/tradingcards/ajaxcreatebooster");
		Dictionary<string, string> data = new(4) {
			["appid"] = entry.AppID.ToString(CultureInfo.InvariantCulture),
			["series"] = entry.Series.ToString(CultureInfo.InvariantCulture),
			["tradability_preference"] = preference.ToString(CultureInfo.InvariantCulture)
		};

		ObjectResponse<JsonDocument>? reply = await bot.ArchiWebHandler.UrlPostToJsonObjectWithSession<JsonDocument>(request, data: data).ConfigureAwait(false);
		JsonDocument? content = reply?.Content;

		if (content == null) {
			return new CraftOutcome(false, "Steam did not answer the craft request.", false, 0, 0, 0);
		}

		using (content) {
			JsonElement root = content.RootElement;
			int result = 0;

			if (root.TryGetProperty("purchase_result", out JsonElement purchase) && (purchase.ValueKind == JsonValueKind.Object) && purchase.TryGetProperty("success", out JsonElement successElement)) {
				result = ReadInt(successElement);
			} else if (root.TryGetProperty("success", out JsonElement successRoot)) {
				result = ReadInt(successRoot);
			}

			if (result != (int) EResult.OK) {
				string reason = $"Steam refused the craft (code {result}).";

				if (result == (int) EResult.LimitExceeded) {
					reason = "Steam says the booster pack limit is reached. Try again later.";
				} else if (result == (int) EResult.Fail) {
					reason = "Steam refused to craft the booster pack. Check the gem balance and the game list.";
				}

				return new CraftOutcome(false, reason, false, 0, 0, 0);
			}

			bool hasTotal = root.TryGetProperty("goo_amount", out JsonElement totalElement);

			if (!hasTotal) {
				return new CraftOutcome(true, string.Empty, false, 0, 0, 0);
			}

			uint total = ReadUIntElement(totalElement);
			uint tradable = root.TryGetProperty("tradable_goo_amount", out JsonElement tradableElement) ? ReadUIntElement(tradableElement) : 0;
			uint untradable = root.TryGetProperty("untradable_goo_amount", out JsonElement untradableElement) ? ReadUIntElement(untradableElement) : 0;

			return new CraftOutcome(true, string.Empty, true, total, tradable, untradable);
		}
	}

	private static async Task<(bool Success, string Error)> ExchangeGooAsync(Bot bot, Asset asset, bool unpackSacks) {
		Uri request = new(ArchiWebHandler.SteamCommunityURL, $"/profiles/{bot.SteamID}/ajaxexchangegoo");
		uint amountIn;
		uint denominationIn;
		uint denominationOut;
		ulong expectedOut;

		if (unpackSacks) {
			denominationIn = 1000;
			amountIn = asset.Amount;
			denominationOut = 1;
			expectedOut = (ulong) asset.Amount * 1000;
		} else {
			denominationIn = 1;
			amountIn = asset.Amount - (asset.Amount % 1000);
			denominationOut = 1000;
			expectedOut = amountIn / 1000;
		}

		Dictionary<string, string> data = new(7) {
			["appid"] = Asset.SteamAppID.ToString(CultureInfo.InvariantCulture),
			["assetid"] = asset.AssetID.ToString(CultureInfo.InvariantCulture),
			["goo_denomination_in"] = denominationIn.ToString(CultureInfo.InvariantCulture),
			["goo_amount_in"] = amountIn.ToString(CultureInfo.InvariantCulture),
			["goo_denomination_out"] = denominationOut.ToString(CultureInfo.InvariantCulture),
			["goo_amount_out_expected"] = expectedOut.ToString(CultureInfo.InvariantCulture)
		};

		ObjectResponse<JsonDocument>? reply = await bot.ArchiWebHandler.UrlPostToJsonObjectWithSession<JsonDocument>(request, data: data).ConfigureAwait(false);
		JsonDocument? content = reply?.Content;

		if (content == null) {
			return (false, "Steam did not answer the gem exchange request.");
		}

		using (content) {
			JsonElement root = content.RootElement;
			int success = root.TryGetProperty("success", out JsonElement successElement) ? ReadInt(successElement) : 0;

			if (success == 1) {
				return (true, string.Empty);
			}

			string message = root.TryGetProperty("message", out JsonElement messageElement) && (messageElement.ValueKind == JsonValueKind.String)
				? messageElement.GetString() ?? string.Empty
				: string.Empty;

			return (false, string.IsNullOrEmpty(message) ? $"Steam refused the gem exchange (code {success})." : message);
		}
	}

	private static uint ParseUInt(string value) => uint.TryParse(value, NumberStyles.None, CultureInfo.InvariantCulture, out uint result) ? result : 0;

	private static uint ReadUInt(JsonElement item, string name) {
		if (!item.TryGetProperty(name, out JsonElement element)) {
			return 0;
		}

		return ReadUIntElement(element);
	}

	private static uint ReadUIntElement(JsonElement element) {
		return element.ValueKind switch {
			JsonValueKind.Number => element.TryGetUInt32(out uint number) ? number : 0,
			JsonValueKind.String => ParseUInt(element.GetString() ?? string.Empty),
			_ => 0
		};
	}

	private static int ReadInt(JsonElement element) {
		return element.ValueKind switch {
			JsonValueKind.Number => element.TryGetInt32(out int number) ? number : 0,
			JsonValueKind.String => int.TryParse(element.GetString(), NumberStyles.Integer, CultureInfo.InvariantCulture, out int number) ? number : 0,
			_ => 0
		};
	}

	private static string ReadString(JsonElement item, string name) {
		return item.TryGetProperty(name, out JsonElement element) && (element.ValueKind == JsonValueKind.String)
			? element.GetString() ?? string.Empty
			: string.Empty;
	}

	private static bool TryParseAvailableAt(string text, out DateTime parsed) {
		CultureInfo culture = CultureInfo.GetCultureInfo("en-US");

		foreach (string format in AvailableAtFormats) {
			if (DateTime.TryParseExact(text, format, culture, DateTimeStyles.None, out parsed)) {
				return true;
			}
		}

		return DateTime.TryParse(text, culture, DateTimeStyles.None, out parsed);
	}

	private sealed record BoosterEntry(uint AppID, string Name, uint Series, uint Price, bool Unavailable, string? AvailableAt, long? AvailableAtUnix);

	private sealed record BoosterPage(uint TotalGems, uint TradableGems, uint UntradableGems, List<BoosterEntry> Entries);

	private sealed record BoosterInventory(uint Sacks, uint TradableSacks, List<BoosterPack> Boosters);

	private sealed class BoosterPack {
		internal BoosterPack(uint appID, string name, uint count, bool tradable, bool marketable) {
			AppID = appID;
			Name = name;
			Count = count;
			Tradable = tradable;
			Marketable = marketable;
		}

		internal uint AppID { get; }
		internal string Name { get; }
		internal uint Count { get; set; }
		internal bool Tradable { get; }
		internal bool Marketable { get; }
	}

	private sealed record CraftOutcome(bool Success, string Error, bool HasBalances, uint TotalGems, uint TradableGems, uint UntradableGems);

	private sealed record GemShareCandidate(Bot Bot, IReadOnlyList<Asset> Items, ulong TradableGems);

	private sealed record GemShareOutcome(bool Success, string DonorName, string Detail) {
		internal static GemShareOutcome Sent(string donorName, string detail) => new(true, donorName, detail);

		internal static GemShareOutcome Failed(string detail) => new(false, string.Empty, detail);
	}
}
