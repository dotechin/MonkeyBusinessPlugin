using System.Globalization;
using SteamKit2;

namespace MonkeyTransferPlugin.Services;

internal sealed class ParsedWatchCommand {
	internal string BotName { get; init; } = "";
	internal ulong RecipientSteamID { get; init; }
	internal bool PanelNotifications { get; init; }
	internal ulong NotifySteamID { get; init; }
	internal int Minutes { get; init; }
	internal string[] Keywords { get; init; } = [];
	internal int IntervalMinutes { get; init; }
	internal int ReplyTimeoutMinutes { get; init; }
	internal string Pattern { get; init; } = "";
	internal string Comparison { get; init; } = "";
	internal decimal Threshold { get; init; }
	internal string Message { get; init; } = "";
}

internal static class WatchCommandParser {
	internal const string NotifyFlag = "--notify";
	internal const int MaxMinutes = 525600;
	internal const string OneTimeUsage = "monkeywatch <bot> <recipient-steamid64> <minutes> <keyword,keyword> <message...> [--notify <steamid64>]";
	internal const string RecurringUsage = "monkeywatchrepeat <bot> <recipient-steamid64> <interval-minutes> <timeout-minutes> <pattern> <gt|gte|eq|ne|lt|lte> <number> <message...> [--notify <steamid64>]";

	internal static bool TryParseOneTime(IReadOnlyList<string> args, out ParsedWatchCommand? request, out string? error) {
		request = null;
		string usage = $"Usage: {OneTimeUsage} (1-525600 minutes)";
		if (!TryExtractNotify(args, out string[] tokens, out ulong flagNotifyID, out bool hasNotifyFlag, out error)) {
			return false;
		}
		if (tokens.Length < 4 || !IsIndividualSteamID(tokens[2], out ulong recipientID)) {
			error = usage;
			return false;
		}

		var target = ResolveNotificationTarget(tokens[3], flagNotifyID, hasNotifyFlag);
		if (target.Error != null) {
			error = target.Error;
			return false;
		}
		int offset = target.Offset;
		bool panelNotifications = target.PanelNotifications;
		ulong notifyID = target.NotifySteamID;

		int minutesIndex = offset;
		int keywordIndex = offset + 1;
		int messageIndex = offset + 2;
		if (tokens.Length <= messageIndex || !int.TryParse(tokens[minutesIndex], NumberStyles.None, CultureInfo.InvariantCulture, out int minutes) ||
			minutes < 1 || minutes > MaxMinutes) {
			error = usage;
			return false;
		}

		string[] keywords = tokens[keywordIndex].Split(',', StringSplitOptions.TrimEntries);
		if (keywords.Any(string.IsNullOrWhiteSpace)) {
			error = "Provide one or more non-empty comma-separated keywords.";
			return false;
		}

		string message = string.Join(" ", tokens.Skip(messageIndex)).Trim();
		if (string.IsNullOrWhiteSpace(message)) {
			error = usage;
			return false;
		}

		request = new ParsedWatchCommand {
			BotName = tokens[1], RecipientSteamID = recipientID, PanelNotifications = panelNotifications, NotifySteamID = notifyID,
			Minutes = minutes, Keywords = keywords, Message = message
		};
		error = null;
		return true;
	}

	internal static bool TryParseRecurring(IReadOnlyList<string> args, out ParsedWatchCommand? request, out string? error) {
		request = null;
		string usage = $"Usage: {RecurringUsage}";
		if (!TryExtractNotify(args, out string[] tokens, out ulong flagNotifyID, out bool hasNotifyFlag, out error)) {
			return false;
		}
		if (tokens.Length < 4 || !IsIndividualSteamID(tokens[2], out ulong recipientID)) {
			error = usage;
			return false;
		}

		var target = ResolveNotificationTarget(tokens[3], flagNotifyID, hasNotifyFlag);
		if (target.Error != null) {
			error = target.Error;
			return false;
		}
		int offset = target.Offset;
		bool panelNotifications = target.PanelNotifications;
		ulong notifyID = target.NotifySteamID;

		int intervalIndex = offset;
		int timeoutIndex = offset + 1;
		int patternIndex = offset + 2;
		int comparisonIndex = offset + 3;
		int thresholdIndex = offset + 4;
		int messageIndex = offset + 5;
		if (tokens.Length <= messageIndex ||
			!int.TryParse(tokens[intervalIndex], NumberStyles.AllowLeadingSign, CultureInfo.InvariantCulture, out int interval) ||
			!int.TryParse(tokens[timeoutIndex], NumberStyles.AllowLeadingSign, CultureInfo.InvariantCulture, out int timeout) ||
			!decimal.TryParse(tokens[thresholdIndex], NumberStyles.AllowLeadingSign | NumberStyles.AllowDecimalPoint, CultureInfo.InvariantCulture, out decimal threshold)) {
			error = usage;
			return false;
		}

		string message = string.Join(" ", tokens.Skip(messageIndex)).Trim();
		if (string.IsNullOrWhiteSpace(message)) {
			error = usage;
			return false;
		}

		request = new ParsedWatchCommand {
			BotName = tokens[1], RecipientSteamID = recipientID, PanelNotifications = panelNotifications, NotifySteamID = notifyID,
			IntervalMinutes = interval, ReplyTimeoutMinutes = timeout, Pattern = tokens[patternIndex],
			Comparison = tokens[comparisonIndex].ToLowerInvariant(), Threshold = threshold, Message = message
		};
		error = null;
		return true;
	}

	private static (int Offset, bool PanelNotifications, ulong NotifySteamID, string? Error) ResolveNotificationTarget(string third, ulong flagNotifyID, bool hasNotifyFlag) {
		bool positionalPanel = third.Equals("panel", StringComparison.OrdinalIgnoreCase);
		bool positionalSteamID = IsIndividualSteamID(third, out ulong positionalNotifyID);
		if (positionalPanel || positionalSteamID) {
			if (hasNotifyFlag) {
				return (0, false, 0, "Use either the positional notification target or --notify, not both.");
			}
			return (4, positionalPanel, positionalPanel ? 0 : positionalNotifyID, null);
		}
		if (hasNotifyFlag) {
			return (3, false, flagNotifyID, null);
		}
		return (3, true, 0, null);
	}

	private static bool TryExtractNotify(IReadOnlyList<string> args, out string[] tokens, out ulong notifySteamID, out bool hasNotifyFlag, out string? error) {
		List<string> kept = new(args.Count);
		notifySteamID = 0;
		hasNotifyFlag = false;
		error = null;
		for (int index = 0; index < args.Count; index++) {
			string token = args[index];
			if (index >= 3 && token.Equals(NotifyFlag, StringComparison.OrdinalIgnoreCase)) {
				if (hasNotifyFlag) {
					error = "Specify --notify only once.";
					tokens = [];
					return false;
				}
				if (index + 1 >= args.Count || !IsIndividualSteamID(args[index + 1], out ulong flagID)) {
					error = "The --notify value must be a 17-digit SteamID64 of an individual account.";
					tokens = [];
					return false;
				}
				hasNotifyFlag = true;
				notifySteamID = flagID;
				index++;
				continue;
			}
			kept.Add(token);
		}
		tokens = kept.ToArray();
		return true;
	}

	private static bool IsIndividualSteamID(string value, out ulong steamID) =>
		ulong.TryParse(value, NumberStyles.None, CultureInfo.InvariantCulture, out steamID) && new SteamID(steamID).IsIndividualAccount;
}
