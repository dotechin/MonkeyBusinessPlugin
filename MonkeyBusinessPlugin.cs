using System.ComponentModel;
using System.Composition;
using System.Globalization;
using System.Reflection;
using System.Text.Json.Serialization;
using ArchiSteamFarm.Core;
using ArchiSteamFarm.Plugins.Interfaces;
using ArchiSteamFarm.Steam;
using MonkeyBusinessPlugin.Services;
using SteamKit2;
using SteamKit2.Internal;

namespace MonkeyBusinessPlugin;

[Export(typeof(IPlugin))]
public sealed class MonkeyBusinessPlugin : IPlugin, IBotCommand, IBotSteamClient {
	[JsonInclude]
	public string Name => "Monkey Business Plugin";

	[JsonInclude]
	public Version Version {
		get {
			string? informationalVersion = typeof(MonkeyBusinessPlugin).Assembly.GetCustomAttribute<AssemblyInformationalVersionAttribute>()?.InformationalVersion;
			string? versionText = informationalVersion?.Split('+')[0];
			if (Version.TryParse(versionText, out Version? version)) {
				return version;
			}

			return typeof(MonkeyBusinessPlugin).Assembly.GetName().Version ?? new Version(0, 0, 0, 9);
		}
	}

	public Task OnLoaded(CancellationToken cancellationToken = default) {
		ASF.ArchiLogger.LogGenericInfo($"{Name} v{Version.ToString(3)} loaded.");
		TransferService.Instance.StartWatchScheduler();
		BoosterService.Instance.StartAutoCraftScheduler();
		InventoryScanService.Instance.StartBackgroundRefresh();

		return Task.CompletedTask;
	}

	public Task<string?> OnBotCommand(Bot bot, EBotUserAccess access, string message, string[] args, ulong steamID = 0, CancellationToken cancellationToken = default) {
		ArgumentNullException.ThrowIfNull(bot);

		if (!Enum.IsDefined(access)) {
			throw new InvalidEnumArgumentException(nameof(access), (int) access, typeof(EBotUserAccess));
		}

		return TransferService.Instance.OnBotCommandAsync(bot, access, args, steamID, cancellationToken);
	}

	public Task<IReadOnlyCollection<ClientMsgHandler>?> OnBotSteamHandlersInit(Bot bot, CancellationToken cancellationToken = default) =>
		Task.FromResult<IReadOnlyCollection<ClientMsgHandler>?>([RawMessageHandler.Create(bot)]);

	public Task OnBotSteamCallbacksInit(Bot bot, CallbackManager callbackManager, CancellationToken cancellationToken = default) {
		callbackManager.SubscribeServiceNotification<FriendMessagesClient, CFriendMessages_IncomingMessage_Notification>(notification => {
			if (notification.Body.local_echo || (EChatEntryType) notification.Body.chat_entry_type != EChatEntryType.ChatMsg ||
				notification.Body.steamid_friend == 0) {
				return;
			}

			string message = !string.IsNullOrEmpty(notification.Body.message_no_bbcode)
				? notification.Body.message_no_bbcode
				: notification.Body.message;
			if (!string.IsNullOrEmpty(message)) {
				_ = TransferService.Instance.HandleWatchedMessageAsync(bot, notification.Body.steamid_friend, message, notification.Body.rtime32_server_timestamp);
			}
		});
		return Task.CompletedTask;
	}
}
