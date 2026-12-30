using System.Globalization;
using System.Text;
using System.Text.Json;
using ArchiSteamFarm.Core;
using ArchiSteamFarm.Steam;
using SteamKit2;
using SteamKit2.Internal;
using MonkeyBusinessPlugin.Models;

namespace MonkeyBusinessPlugin.Services;

public sealed class TransferService {
	private const string UniqueCommand = "mkt";
	private const string AliasAddCommand = "mktaliasadd";
	private const string AliasListCommand = "mktaliaslist";
	private const string AliasRemoveCommand = "mktaliasremove";
	private const string WatchCommand = "monkeywatch";
	private const string WatchRepeatCommand = "monkeywatchrepeat";
	private const string WatchListCommand = "monkeywatchlist";
	private const string WatchCancelCommand = "monkeywatchcancel";
	private const string WatchNotificationsCommand = "monkeywatchnotifications";
	private const string WhitelistCommand = "mktwhitelist";
	private const string WhitelistSaveCommand = "mktwhitelistsave";
	private const string PanelLoadCommand = "mktpanelload";
	private const string PanelSaveCommand = "mktpanelsave";
	public static TransferService Instance { get; } = new();

	private readonly BatchingService batchingService = new();
	private readonly InventoryService inventoryService = new();
	private readonly WhitelistService whitelistService;
	private readonly PanelDataService panelDataService;
	private readonly CommandAliasService aliasService;
	private readonly MessageWatchService watchService;

	private TransferService() {
		string? pluginDirectory = Path.GetDirectoryName(typeof(MonkeyBusinessPlugin).Assembly.Location);
		pluginDirectory = string.IsNullOrEmpty(pluginDirectory) ? AppContext.BaseDirectory : pluginDirectory;
		Directory.CreateDirectory(pluginDirectory);
		whitelistService = new WhitelistService(Path.Combine(pluginDirectory, "item-whitelist.json"));
		panelDataService = new PanelDataService(Path.Combine(pluginDirectory, "panel-data.json"));
		aliasService = new CommandAliasService(Path.Combine(pluginDirectory, "command-aliases.json"), IsTargetCommand, IsKnownCommand);
		watchService = new MessageWatchService(Path.Combine(pluginDirectory, "message-watches.json"));
	}

	public async Task<string?> OnBotCommandAsync(Bot bot, EBotUserAccess access, string[] args, ulong steamID, CancellationToken cancellationToken = default) {
		ArgumentNullException.ThrowIfNull(bot);

		if ((args.Length == 0) || CommandAliasService.IsAsfDispatchActive) {
			return null;
		}

		string command = args[0].ToLowerInvariant();

		if (!IsKnownCommand(command)) {
			try {
				string[]? expanded = aliasService.Expand(args);
				if (expanded == null) {
					return null;
				}

				args = expanded;
				command = args[0].ToLowerInvariant();
			} catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or JsonException) {
				ASF.ArchiLogger.LogGenericWarningException(exception);
				return null;
			}

			if (CommandAliasService.IsAsfCommand(command)) {
				return await CommandAliasService.DispatchAsfAsync(args, access, steamID, cancellationToken, bot.Commands.Response).ConfigureAwait(false);
			}
		}

		if (IsKnownCommand(command) && CommandHelp.IsHelpRequest(args)) {
			return bot.Commands.FormatBotResponse(CommandHelp.BuildMessage(command));
		}

		return command switch {
			UniqueCommand => await HandleUniqueTransferAsync(bot, access, args).ConfigureAwait(false),
			AliasAddCommand or AliasListCommand or AliasRemoveCommand => HandleAliasCommand(bot, access, command, args),
			WatchCommand or WatchRepeatCommand or WatchListCommand or WatchCancelCommand or WatchNotificationsCommand => await HandleWatchCommandAsync(bot, access, command, args, cancellationToken).ConfigureAwait(false),
			MaxedTransferService.MaxedTransferCommand => await MaxedTransferService.Instance.HandleMaxedTransferAsync(bot, access, args).ConfigureAwait(false),
			MaxedTransferService.MaxedInfoCommand => await MaxedTransferService.Instance.HandleMaxedInfoAsync(bot, access, args).ConfigureAwait(false),
			BoosterService.BoosterInfoCommand => await BoosterService.Instance.HandleBoosterInfoAsync(bot, access, args).ConfigureAwait(false),
			BoosterService.BoosterCommand => await BoosterService.Instance.HandleBoosterAsync(bot, access, args).ConfigureAwait(false),
			BoosterService.BoosterGemsCommand => await BoosterService.Instance.HandleBoosterGemsAsync(bot, access, args).ConfigureAwait(false),
			BoosterService.BoosterAutoCommand or BoosterService.BoosterAutoAddCommand or BoosterService.BoosterAutoRemoveCommand or BoosterService.BoosterShareCommand => await BoosterService.Instance.HandleBoosterAutoAsync(bot, access, args).ConfigureAwait(false),
			WhitelistCommand or WhitelistSaveCommand => HandleWhitelistCommand(bot, access, command, args),
			PanelLoadCommand or PanelSaveCommand => HandlePanelDataCommand(bot, access, command, args),
			InventoryScanService.InventoryReadCommand or InventoryScanService.InventoryAutoCommand or InventoryScanService.ProfilesCommand => await InventoryScanService.Instance.HandleCommandAsync(bot, access, command, args, cancellationToken).ConfigureAwait(false),
			_ => null
		};
	}

	private async Task<string?> HandleUniqueTransferAsync(Bot requestingBot, EBotUserAccess access, IReadOnlyList<string> args) {
		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? requestingBot.Commands.FormatBotResponse($"Access denied. {UniqueCommand} requires Master access.") : null;
		}

		if (args.Count < 3) {
			return requestingBot.Commands.FormatBotResponse($"Usage: {UniqueCommand} <bot1> <bot2> [gameID] [modes] [--force|-f]");
		}

		if (!TryGetBot(args[1], out Bot? sourceBot) || (sourceBot == null) || !TryGetBot(args[2], out Bot? targetBot) || (targetBot == null)) {
			return requestingBot.Commands.FormatBotResponse("One or both bot names were not found.");
		}

		if (ReferenceEquals(sourceBot, targetBot)) {
			return requestingBot.Commands.FormatBotResponse("Source and target bots must be different.");
		}

		if (!sourceBot.IsConnectedAndLoggedOn || !targetBot.IsConnectedAndLoggedOn) {
			return requestingBot.Commands.FormatBotResponse("Both bots must be connected and logged on before transferring items.");
		}

		(bool force, uint? gameAppID, uint? gemAmount, List<string> modeTokens, bool invalidGameAppID, bool invalidGemAmount) = ParseArguments(args.Skip(3));

		if (invalidGameAppID) {
			return requestingBot.Commands.FormatBotResponse("Specify at most one non-zero game ID.");
		}

		if (invalidGemAmount) {
			return requestingBot.Commands.FormatBotResponse("The gem amount must be a whole number of 1 or more. Example: gems:1200.");
		}

		if (modeTokens.Any(static token => token.Equals("gems", StringComparison.OrdinalIgnoreCase))) {
			return requestingBot.Commands.FormatBotResponse("Use gems:<amount> to send gems, for example gems:1200.");
		}

		HashSet<ArchiSteamFarm.Steam.Data.EAssetType> allowedTypes = [];
		List<string> normalizedModes = [];
		List<string> invalidModes = [];

		if ((modeTokens.Count > 0) || !gemAmount.HasValue) {
			if (!inventoryService.TryResolveModes(modeTokens, out allowedTypes, out normalizedModes, out invalidModes)) {
				return requestingBot.Commands.FormatBotResponse($"Unsupported modes: {string.Join(", ", invalidModes)}. Supported modes: all, cards, bgs, ems, boosters (bps). Add gems:<amount> to send gems.");
			}
		}

		if (gemAmount.HasValue) {
			normalizedModes.Add("gems");
		}

		HashSet<AssetMatchKey> whitelistedItems = [.. whitelistService.Load().Entries.Select(static entry => entry.ToKey())];
		InventorySelectionResult selectionResult = new() { Items = [], WhitelistedUniqueItemCount = 0 };

		if (allowedTypes.Count > 0) {
			try {
				selectionResult = await inventoryService.GetUniqueItemsToTransferAsync(sourceBot, targetBot, allowedTypes, whitelistedItems, force, gameAppID).ConfigureAwait(false);
			} catch (Exception exception) {
				sourceBot.ArchiLogger.LogGenericWarningException(exception);
				return requestingBot.Commands.FormatBotResponse($"Failed to inspect inventories: {exception.Message}");
			}
		}

		List<ArchiSteamFarm.Steam.Data.Asset> transferItems = [.. selectionResult.Items];

		if (gemAmount.HasValue) {
			GemTransferSelection gemSelection;

			try {
				gemSelection = await inventoryService.GetGemItemsToTransferAsync(sourceBot, gemAmount.Value).ConfigureAwait(false);
			} catch (Exception exception) {
				sourceBot.ArchiLogger.LogGenericWarningException(exception);
				return requestingBot.Commands.FormatBotResponse($"Failed to inspect gem inventory: {exception.Message}");
			}

			if (!gemSelection.Success) {
				return requestingBot.Commands.FormatBotResponse($"Cannot send {gemAmount.Value} gems from {sourceBot.BotName}. Tradable loose gems: {gemSelection.AvailableLoose}. Tradable sacks: {gemSelection.AvailableSacks} (a sack is 1000 gems).");
			}

			transferItems.AddRange(gemSelection.Items);
		}

		if (transferItems.Count == 0) {
			string whitelistSuffix = selectionResult.WhitelistedUniqueItemCount > 0 ? $" Whitelisted unique items skipped: {selectionResult.WhitelistedUniqueItemCount}." : string.Empty;
			string gameAppIDLabel = gameAppID.HasValue ? $" for game ID {gameAppID.Value}" : string.Empty;
			return requestingBot.Commands.FormatBotResponse($"No unique tradable items found for {sourceBot.BotName} -> {targetBot.BotName}{gameAppIDLabel} using modes: {string.Join(", ", normalizedModes)}.{whitelistSuffix}");
		}

		TransferRequest request = new() {
			TransferId = Guid.NewGuid(),
			SourceBotName = sourceBot.BotName,
			TargetBotName = targetBot.BotName,
			Modes = normalizedModes,
			Force = force,
			WhitelistedUniqueItemCount = selectionResult.WhitelistedUniqueItemCount,
			GemAmount = gemAmount ?? 0,
			Batches = [.. batchingService.CreateBatches(transferItems)]
		};

		return await ExecuteTransferAsync(requestingBot, request).ConfigureAwait(false);
	}

	private async Task<string> ExecuteTransferAsync(Bot requestingBot, TransferRequest request) {
		if (!TryGetBot(request.SourceBotName, out Bot? sourceBot) || (sourceBot == null) || !TryGetBot(request.TargetBotName, out Bot? targetBot) || (targetBot == null)) {
			return requestingBot.Commands.FormatBotResponse("Unable to execute transfer because one of the bots is unavailable.");
		}

		if (!sourceBot.IsConnectedAndLoggedOn || !targetBot.IsConnectedAndLoggedOn) {
			return requestingBot.Commands.FormatBotResponse("Unable to execute transfer because one or both bots are offline.");
		}

		string? tradeToken;

		try {
			tradeToken = await targetBot.ArchiHandler.GetTradeToken().ConfigureAwait(false);
		} catch (Exception exception) {
			targetBot.ArchiLogger.LogGenericWarningException(exception);
			return requestingBot.Commands.FormatBotResponse($"Failed to fetch {targetBot.BotName}'s trade token: {exception.Message}");
		}

		List<ulong> tradeOfferIds = [];
		HashSet<ulong> mobileApprovalOfferIds = [];
		int completedBatchCount = 0;

		foreach (TransferBatch batch in request.Batches) {
			try {
				(bool success, HashSet<ulong>? offerIds, HashSet<ulong>? mobileOffersRequiringApproval) = await sourceBot.ArchiWebHandler.SendTradeOffer(targetBot.SteamID, itemsToGive: batch.ToAssets(), token: string.IsNullOrEmpty(tradeToken) ? null : tradeToken, customMessage: $"Monkey Business {request.TransferId} batch {batch.BatchNumber}/{request.BatchCount}", forcedSingleOffer: true, itemsPerTrade: BatchingService.SafeBatchLimit).ConfigureAwait(false);

				if (!success) {
					return requestingBot.Commands.FormatBotResponse($"Transfer {request.TransferId} failed while sending batch {batch.BatchNumber}/{request.BatchCount}. Sent batches: {completedBatchCount}. Trade offers: {(tradeOfferIds.Count > 0 ? string.Join(", ", tradeOfferIds) : "none")}{BuildMobileApprovalSummarySuffix(mobileApprovalOfferIds)}{BuildWhitelistSummarySuffix(request)}");
				}

				completedBatchCount++;

				if (offerIds != null) {
					tradeOfferIds.AddRange(offerIds);
				}

				if (mobileOffersRequiringApproval != null) {
					mobileApprovalOfferIds.UnionWith(mobileOffersRequiringApproval);
				}
			} catch (Exception exception) {
				sourceBot.ArchiLogger.LogGenericWarningException(exception);
				return requestingBot.Commands.FormatBotResponse($"Transfer {request.TransferId} aborted on batch {batch.BatchNumber}/{request.BatchCount}: {exception.Message}{BuildMobileApprovalSummarySuffix(mobileApprovalOfferIds)}{BuildWhitelistSummarySuffix(request)}");
			}
		}

		string confirmationSuffix = BuildMobileApprovalSummarySuffix(mobileApprovalOfferIds);

		if ((mobileApprovalOfferIds.Count > 0) && sourceBot.HasMobileAuthenticator) {
			try {
				(bool confirmed, _, string message) = await sourceBot.Actions.HandleTwoFactorAuthenticationConfirmations(true, EMobileConfirmationType.Trade, mobileApprovalOfferIds, true).ConfigureAwait(false);
				confirmationSuffix = confirmed ? " Trade confirmed." : $" Trade confirmation failed: {message}";
			} catch (Exception exception) {
				sourceBot.ArchiLogger.LogGenericWarningException(exception);
				confirmationSuffix = $" Trade confirmation failed: {exception.Message}";
			}
		}

		return requestingBot.Commands.FormatBotResponse($"Transfer {request.TransferId} completed successfully: {request.TotalItemCount} items in {completedBatchCount} batch(es). Trade offers: {(tradeOfferIds.Count > 0 ? string.Join(", ", tradeOfferIds) : "created without retrievable IDs")}{confirmationSuffix}{BuildWhitelistSummarySuffix(request)}{BuildGemSummarySuffix(request)}");
	}

	private static bool IsPluginTargetCommand(string command) => command is UniqueCommand or MaxedTransferService.MaxedTransferCommand;

	private static bool IsTargetCommand(string command) => IsPluginTargetCommand(command) || command is WatchCommand or WatchRepeatCommand or WatchListCommand or WatchCancelCommand or WatchNotificationsCommand || CommandAliasService.IsAsfCommand(command);

	private static bool IsKnownCommand(string command) => IsPluginTargetCommand(command) || command is AliasAddCommand or AliasListCommand or AliasRemoveCommand or WatchCommand or WatchRepeatCommand or WatchListCommand or WatchCancelCommand or WatchNotificationsCommand or WhitelistCommand or WhitelistSaveCommand or PanelLoadCommand or PanelSaveCommand or InventoryScanService.InventoryReadCommand or InventoryScanService.InventoryAutoCommand or InventoryScanService.ProfilesCommand or MaxedTransferService.MaxedInfoCommand or BoosterService.BoosterInfoCommand or BoosterService.BoosterCommand or BoosterService.BoosterGemsCommand or BoosterService.BoosterAutoCommand or BoosterService.BoosterAutoAddCommand or BoosterService.BoosterAutoRemoveCommand or BoosterService.BoosterShareCommand;

	internal void StartWatchScheduler() => _ = WatchSchedulerAsync();

	private async Task WatchSchedulerAsync() {
		using PeriodicTimer timer = new(TimeSpan.FromSeconds(15));
		do {
			try {
				await RunDueWatchesAsync().ConfigureAwait(false);
			} catch (Exception exception) {
				ASF.ArchiLogger.LogGenericWarningException(exception);
			}
		} while (await timer.WaitForNextTickAsync().ConfigureAwait(false));
	}

	private Task RunDueWatchesAsync() => watchService.RunDueAsync(async watch => {
		if (!TryGetBot(watch.BotName, out Bot? sender) || sender == null || !sender.IsConnectedAndLoggedOn) {
			ASF.ArchiLogger.LogGenericWarning($"Message watch {watch.Id}: sending bot {watch.BotName} is unavailable; retrying in one minute.");
			return WatchSendResult.BotUnavailable;
		}
		try {
			if (await SendCommandMessageAsync(sender, watch.SenderSteamID, watch.Message).ConfigureAwait(false)) {
				return WatchSendResult.Sent;
			}
			ASF.ArchiLogger.LogGenericWarning($"Message watch {watch.Id}: sending failed; retrying at the next interval.");
		} catch (Exception exception) {
			ASF.ArchiLogger.LogGenericWarningException(exception);
			ASF.ArchiLogger.LogGenericWarning($"Message watch {watch.Id}: sending failed; retrying at the next interval.");
		}
		return WatchSendResult.Failed;
	}, watch => ASF.ArchiLogger.LogGenericWarning($"Message watch {watch.Id}: reply timed out."));

	// Bot.SendMessage prepends ASF's SteamMessagePrefix ("/me " by default), which makes other bots see "/me <command>".
	private static async Task<bool> SendCommandMessageAsync(Bot bot, ulong steamID, string message) {
		if (!bot.IsConnectedAndLoggedOn || Encoding.UTF8.GetByteCount(message) > 1900) {
			return false;
		}

		SteamUnifiedMessages? unifiedMessages = RawMessageHandler.GetClient(bot)?.GetHandler<SteamUnifiedMessages>();
		if (unifiedMessages == null) {
			return false;
		}

		CFriendMessages_SendMessage_Request request = new() {
			chat_entry_type = (int) EChatEntryType.ChatMsg,
			contains_bbcode = true,
			message = message.Replace("\\", "\\\\", StringComparison.Ordinal).Replace("[", "\\[", StringComparison.Ordinal),
			steamid = steamID
		};

		try {
			SteamUnifiedMessages.ServiceMethodResponse<CFriendMessages_SendMessage_Response> response = await unifiedMessages.CreateService<FriendMessages>().SendMessage(request).ToTask().ConfigureAwait(false);
			return response.Result == EResult.OK;
		} catch (Exception exception) {
			bot.ArchiLogger.LogGenericWarningException(exception);
			return false;
		}
	}

	private async Task<string?> HandleWatchCommandAsync(Bot bot, EBotUserAccess access, string command, string[] args, CancellationToken cancellationToken) {
		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? bot.Commands.FormatBotResponse($"Access denied. {command} requires Master access.") : null;
		}

		try {
			if (command == WatchListCommand) {
				if (args.Length != 1) {
					return bot.Commands.FormatBotResponse($"Usage: {WatchListCommand}");
				}
				List<MessageWatch> watches = await watchService.ListAsync().ConfigureAwait(false);
				return bot.Commands.FormatBotResponse(watches.Count == 0 ? "No active message watches." :
					"Active message watches:\n" + string.Join("\n", watches.Select(static watch => watch.IntervalMinutes > 0
						? $"{watch.Id} | {watch.BotName} | sender={watch.SenderSteamID} | notify={(watch.PanelNotifications ? "panel" : watch.NotifySteamID)} | interval={watch.IntervalMinutes}m | timeout={watch.ReplyTimeoutMinutes}m | next={watch.NextRunAt:O} | awaiting={watch.AwaitingReply} | pattern={watch.Pattern} | {watch.Comparison} {watch.Threshold.ToString(CultureInfo.InvariantCulture)}"
						: $"{watch.Id} | {watch.BotName} | sender={watch.SenderSteamID} | notify={(watch.PanelNotifications ? "panel" : watch.NotifySteamID)} | expires={watch.ExpiresAt:O} | keywords={string.Join(",", watch.Keywords)}")));
			}

			if (command == WatchNotificationsCommand) {
				if (args.Length != 1) {
					return bot.Commands.FormatBotResponse($"Usage: {WatchNotificationsCommand}");
				}
				List<MessageWatchNotification> notifications = await watchService.ListNotificationsAsync().ConfigureAwait(false);
				// Send SteamIDs as strings so browsers do not round 64-bit numbers.
				var panelNotifications = notifications.Select(static notification => new {
					notification.Id,
					notification.WatchId,
					notification.CreatedAt,
					notification.BotName,
					SenderSteamID = notification.SenderSteamID.ToString(CultureInfo.InvariantCulture),
					notification.Message
				});
				string payload = Convert.ToBase64String(Encoding.UTF8.GetBytes(JsonSerializer.Serialize(panelNotifications)));
				return bot.Commands.FormatBotResponse($"MBNOTIFICATIONS:{payload}");
			}

			if (command == WatchCancelCommand) {
				if (args.Length != 2 || !Guid.TryParse(args[1], out Guid id)) {
					return bot.Commands.FormatBotResponse($"Usage: {WatchCancelCommand} <watch-id>");
				}
				return bot.Commands.FormatBotResponse(await watchService.CancelAsync(id).ConfigureAwait(false) ? $"Watch {id} cancelled." : $"Watch {id} not found.");
			}

			if (command == WatchRepeatCommand) {
				if (!WatchCommandParser.TryParseRecurring(args, out ParsedWatchCommand? recurring, out string? recurringError) || recurring == null) {
					return bot.Commands.FormatBotResponse(recurringError ?? $"Usage: {WatchCommandParser.RecurringUsage}");
				}
				if (!TryGetBot(recurring.BotName, out Bot? repeatBot) || repeatBot == null || !repeatBot.IsConnectedAndLoggedOn) {
					return bot.Commands.FormatBotResponse("The sending bot was not found or is not connected.");
				}
				MessageWatch repeat = new() {
					Id = Guid.NewGuid(), BotName = repeatBot.BotName, SenderSteamID = recurring.RecipientSteamID,
					NotifySteamID = recurring.NotifySteamID, PanelNotifications = recurring.PanelNotifications,
					IntervalMinutes = recurring.IntervalMinutes, ReplyTimeoutMinutes = recurring.ReplyTimeoutMinutes,
					Pattern = recurring.Pattern, Comparison = recurring.Comparison, Threshold = recurring.Threshold, Message = recurring.Message
				};
				await watchService.AddRecurringAsync(repeat).ConfigureAwait(false);
				await RunDueWatchesAsync().ConfigureAwait(false);
				return bot.Commands.FormatBotResponse($"Recurring watch {repeat.Id} created. Check logs if sending fails.");
			}

			if (!WatchCommandParser.TryParseOneTime(args, out ParsedWatchCommand? oneTime, out string? oneTimeError) || oneTime == null) {
				return bot.Commands.FormatBotResponse(oneTimeError ?? $"Usage: {WatchCommandParser.OneTimeUsage}");
			}

			if (!TryGetBot(oneTime.BotName, out Bot? senderBot) || senderBot == null || !senderBot.IsConnectedAndLoggedOn) {
				return bot.Commands.FormatBotResponse("The sending bot was not found or is not connected.");
			}

			DateTimeOffset now = DateTimeOffset.UtcNow;
			MessageWatch watch = new() {
				Id = Guid.NewGuid(), BotName = senderBot.BotName, SenderSteamID = oneTime.RecipientSteamID,
				NotifySteamID = oneTime.NotifySteamID, PanelNotifications = oneTime.PanelNotifications,
				StartedAt = now, ExpiresAt = now.AddMinutes(oneTime.Minutes), Keywords = oneTime.Keywords
			};
			bool sent = await watchService.SendAndWatchAsync(watch, () => SendCommandMessageAsync(senderBot, oneTime.RecipientSteamID, oneTime.Message)).ConfigureAwait(false);
			return bot.Commands.FormatBotResponse(sent ? $"Message sent. Watch {watch.Id} expires at {watch.ExpiresAt:O}." : "Failed to send the message; no watch was created. Steam may have sent part of a multi-part message.");
		} catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or JsonException or InvalidOperationException or ArgumentException) {
			bot.ArchiLogger.LogGenericWarningException(exception);
			return bot.Commands.FormatBotResponse($"Message watch failed: {exception.Message}");
		}
	}

	internal async Task HandleWatchedMessageAsync(Bot bot, ulong senderID, string message, uint serverTimestamp) {
		try {
			MessageWatch? match = await watchService.MatchAsync(bot.BotName, senderID, message, serverTimestamp).ConfigureAwait(false);
			if (match == null) {
				return;
			}

			string notification = $"Message watch {match.Id}: {senderID} replied to {bot.BotName}: {message}";
			bot.ArchiLogger.LogGenericInfo(notification);
			if (match.PanelNotifications) {
				await watchService.AddNotificationAsync(match, message).ConfigureAwait(false);
				return;
			}
			if (!await bot.SendMessage(match.NotifySteamID, notification).ConfigureAwait(false)) {
				bot.ArchiLogger.LogGenericWarning($"Failed to send notification for message watch {match.Id} to {match.NotifySteamID}.");
			}
		} catch (Exception exception) {
			bot.ArchiLogger.LogGenericWarningException(exception);
		}
	}

	private string? HandleWhitelistCommand(Bot bot, EBotUserAccess access, string command, IReadOnlyList<string> args) {
		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? bot.Commands.FormatBotResponse($"Access denied. {command} requires Master access.") : null;
		}

		try {
			if (command == WhitelistCommand) {
				if (args.Count != 1) {
					return bot.Commands.FormatBotResponse($"Usage: {WhitelistCommand}");
				}
				string json = JsonSerializer.Serialize(whitelistService.Load(), JsonPersistence.WhitelistJsonOptions);
				string payload = Convert.ToBase64String(Encoding.UTF8.GetBytes(json));
				return bot.Commands.FormatBotResponse($"MBWHITELIST:{payload}");
			}

			if ((args.Count != 2) || string.IsNullOrWhiteSpace(args[1])) {
				return bot.Commands.FormatBotResponse($"Usage: {WhitelistSaveCommand} <base64-json>");
			}

			byte[] bytes;
			try {
				bytes = Convert.FromBase64String(args[1]);
			} catch (FormatException) {
				return bot.Commands.FormatBotResponse("The whitelist data is not valid base64.");
			}

			WhitelistConfiguration? configuration = JsonSerializer.Deserialize<WhitelistConfiguration>(Encoding.UTF8.GetString(bytes), JsonPersistence.WhitelistJsonOptions);
			if ((configuration?.Entries == null) || configuration.Entries.Any(static entry => entry is null)) {
				return bot.Commands.FormatBotResponse("The whitelist data is not valid.");
			}

			whitelistService.Save(configuration);
			return bot.Commands.FormatBotResponse($"Whitelist saved with {configuration.Entries.Count} entries.");
		} catch (Exception exception) when (exception is JsonException or IOException or UnauthorizedAccessException or ArgumentException) {
			bot.ArchiLogger.LogGenericWarningException(exception);
			return bot.Commands.FormatBotResponse($"Whitelist command failed: {exception.Message}");
		}
	}

	private string? HandlePanelDataCommand(Bot bot, EBotUserAccess access, string command, IReadOnlyList<string> args) {
		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? bot.Commands.FormatBotResponse($"Access denied. {command} requires Master access.") : null;
		}

		try {
			if (command == PanelLoadCommand) {
				if (args.Count != 1) {
					return bot.Commands.FormatBotResponse($"Usage: {PanelLoadCommand}");
				}

				string json = panelDataService.Load();
				string payload = Convert.ToBase64String(Encoding.UTF8.GetBytes(json));
				return bot.Commands.FormatBotResponse($"MBPANEL:{payload}");
			}

			if ((args.Count != 2) || string.IsNullOrWhiteSpace(args[1])) {
				return bot.Commands.FormatBotResponse($"Usage: {PanelSaveCommand} <base64-json>");
			}

			byte[] bytes;
			try {
				bytes = Convert.FromBase64String(args[1]);
			} catch (FormatException) {
				return bot.Commands.FormatBotResponse("The panel data is not valid base64.");
			}

			panelDataService.Save(Encoding.UTF8.GetString(bytes));
			return bot.Commands.FormatBotResponse("Panel data saved.");
		} catch (Exception exception) when (exception is JsonException or IOException or UnauthorizedAccessException or ArgumentException) {
			bot.ArchiLogger.LogGenericWarningException(exception);
			return bot.Commands.FormatBotResponse($"Panel data command failed: {exception.Message}");
		}
	}

	private string? HandleAliasCommand(Bot bot, EBotUserAccess access, string command, string[] args) {
		if (access < EBotUserAccess.Master) {
			return access > EBotUserAccess.None ? bot.Commands.FormatBotResponse($"Access denied. {command} requires Master access.") : null;
		}

		try {
			switch (command) {
				case AliasAddCommand:
					if (args.Length < 3) {
						return bot.Commands.FormatBotResponse($"Usage: {AliasAddCommand} <alias> <command> [arguments]");
					}

					string name = args[1];
					if (!CommandAliasService.IsValidName(name) || IsKnownCommand(name.ToLowerInvariant()) || CommandAliasService.IsAsfCommand(name)) {
						return bot.Commands.FormatBotResponse("Alias names must contain only ASCII letters, digits, or underscores and cannot be ASF or plugin command names.");
					}

					if (!IsTargetCommand(args[2].ToLowerInvariant())) {
						return bot.Commands.FormatBotResponse("Alias targets must be ASF or plugin transfer or message-watch commands, not other aliases.");
					}

					return bot.Commands.FormatBotResponse(aliasService.Add(name, args[2..])
						? $"Alias '{name}' created."
						: $"Alias '{name}' already exists. Remove it before creating a replacement.");
				case AliasListCommand:
					if (args.Length != 1) {
						return bot.Commands.FormatBotResponse($"Usage: {AliasListCommand}");
					}

					Dictionary<string, string[]> aliases = aliasService.List();
					return bot.Commands.FormatBotResponse(aliases.Count == 0
						? "No command aliases configured."
						: "Command aliases:\n" + string.Join("\n", aliases.OrderBy(static alias => alias.Key, StringComparer.OrdinalIgnoreCase).Select(static alias => $"  {alias.Key} = {string.Join(" ", alias.Value)}")));
				default:
					if (args.Length != 2) {
						return bot.Commands.FormatBotResponse($"Usage: {AliasRemoveCommand} <alias>");
					}

					return bot.Commands.FormatBotResponse(aliasService.Remove(args[1])
						? $"Alias '{args[1]}' removed."
						: $"Alias '{args[1]}' not found.");
			}
		} catch (Exception exception) when (exception is IOException or UnauthorizedAccessException or JsonException or ArgumentException) {
			ASF.ArchiLogger.LogGenericWarningException(exception);
			return bot.Commands.FormatBotResponse($"Failed to manage command aliases: {exception.Message}");
		}
	}

	private static (bool Force, uint? GameAppID, uint? GemAmount, List<string> Modes, bool InvalidGameAppID, bool InvalidGemAmount) ParseArguments(IEnumerable<string> rawArguments) {
		bool force = false;
		uint? gameAppID = null;
		uint? gemAmount = null;
		bool invalidGameAppID = false;
		bool invalidGemAmount = false;
		List<string> modes = [];

		foreach (string argument in rawArguments) {
			switch (argument.ToLowerInvariant()) {
				case "--force" or "-f":
					force = true;
					break;
				default:
					if (argument.StartsWith("gems:", StringComparison.OrdinalIgnoreCase)) {
						if (gemAmount.HasValue || !uint.TryParse(argument[5..], NumberStyles.None, CultureInfo.InvariantCulture, out uint parsedGemAmount) || (parsedGemAmount == 0)) {
							invalidGemAmount = true;
						} else {
							gemAmount = parsedGemAmount;
						}
					} else if (uint.TryParse(argument, NumberStyles.None, CultureInfo.InvariantCulture, out uint parsedGameAppID)) {
						if ((parsedGameAppID == 0) || gameAppID.HasValue) {
							invalidGameAppID = true;
						} else {
							gameAppID = parsedGameAppID;
						}
					} else {
						modes.Add(argument);
					}
					break;
			}
		}

		return (force, gameAppID, gemAmount, modes, invalidGameAppID, invalidGemAmount);
	}

	private static bool TryGetBot(string botName, out Bot? bot) {
		ArgumentException.ThrowIfNullOrEmpty(botName);

		bot = null;

		IReadOnlyDictionary<string, Bot>? bots = Bot.BotsReadOnly;

		return (bots != null) && bots.TryGetValue(botName, out bot);
	}

	private static string BuildWhitelistSummarySuffix(TransferRequest request) => request.WhitelistedUniqueItemCount > 0 ? $" | whitelistedUniqueItems={request.WhitelistedUniqueItemCount}" : string.Empty;

	private static string BuildGemSummarySuffix(TransferRequest request) => request.GemAmount > 0 ? $" Gems sent: {request.GemAmount}." : string.Empty;

	private static string BuildMobileApprovalSummarySuffix(HashSet<ulong> mobileApprovalOfferIds) => mobileApprovalOfferIds.Count == 0
		? string.Empty
		: $" | mobileApprovalRequired={string.Join(", ", mobileApprovalOfferIds)}";

}
