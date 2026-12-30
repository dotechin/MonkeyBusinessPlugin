namespace MonkeyBusinessPlugin.Services;

internal static class CommandHelp {
	internal static bool IsHelpRequest(IReadOnlyList<string> args) =>
		(args.Count == 2) &&
		(args[1].Equals("--help", StringComparison.OrdinalIgnoreCase) || args[1].Equals("-h", StringComparison.OrdinalIgnoreCase));

	internal static string BuildMessage(string command) {
		string details = command.ToLowerInvariant() switch {
			"mkt" => """
				Usage: mkt <bot1> <bot2> [gameID] [modes] [--force|-f] [gems:<amount>]
				Send unique items between connected ASF bots. Modes: all (default), cards, bgs, ems, boosters (bps).
				gameID filters items by their Steam game ID; modes can be combined with commas.
				Add gems:<amount> to send exactly that many tradable gems. Gem stacks can be split. gameID, force and the whitelist do not apply to gems.
				--force or -f skips the destination ownership check. Booster packs always skip it and the whitelist.
				""",
			"maxedtransfer" => """
				Usage: maxedtransfer BotA BotB [--include-events] or maxedtransfer BotB [--include-events]
				Send non-foil cards from level 5 badges to another ASF bot, up to 256 per offer. BotA defaults to the bot receiving the command.
				Event cards from sales, awards and other special events are ignored, because those badges do not stop at level 5. Add --include-events to send them too.
				""",
			"mktmaxedinfo" => """
				Usage: mktmaxedinfo BotA [--include-events]
				Return maxed badge count and ready card count for the Monkey Business panel.
				""",
			"mktboosterinfo" => """
				Usage: mktboosterinfo <bot>
				Return gem balance, booster packs owned and craftable booster packs for the Monkey Business panel.
				""",
			"mktbooster" => """
				Usage: mktbooster <bot> <appID> [count]
				Craft booster packs with gems for one game. count defaults to 1 and can be at most 100.
				""",
			"mktboostergems" => """
				Usage: mktboostergems <bot> <pack|unpack>
				pack turns gems into sacks of 1000 gems. unpack turns sacks of gems into gems.
				""",
			"mktboosterauto" => """
				Usage: mktboosterauto <bot> <on|off>
				Turn the automatic booster craft queue on or off for one bot. The plugin checks the queue every 5 minutes and crafts one pack per selected game when gems are enough.
				""",
			"mktboosterautoadd" => """
				Usage: mktboosterautoadd <bot> <appID>
				Add a game to the automatic booster craft queue for one bot.
				""",
			"mktboosterautoremove" => """
				Usage: mktboosterautoremove <bot> <appID>
				Remove a game from the automatic booster craft queue for one bot.
				""",
			"mktboostershare" => """
				Usage: mktboostershare <bot> <on|off>
				Turn gem sharing for booster crafting on or off for one bot. It is off by default. When on and the bot lacks gems for one pack, the missing amount is sent from another online bot with tradable gems.
				""",
			"mktaliasadd" => """
				Usage: mktaliasadd <alias> <command> [arguments]
				Create a shortcut for a supported ASF or plugin command. Invocation arguments are appended.
				""",
			"mktaliaslist" => """
				Usage: mktaliaslist
				List saved command aliases.
				""",
			"mktaliasremove" => """
				Usage: mktaliasremove <alias>
				Remove a saved command alias.
				""",
			"monkeywatch" => """
				Usage: monkeywatch <bot> <recipient-steamid64> <minutes> <keyword,keyword> <message...> [--notify <steamid64>]
				Send a message and watch for keyword matches in private replies. Matches appear on the Monkey Business button by default. Add --notify <steamid64> to send Steam messages instead. The old form with <notify-steamid64|panel> before <minutes> still works.
				""",
			"monkeywatchrepeat" => """
				Usage: monkeywatchrepeat <bot> <recipient-steamid64> <interval-minutes> <timeout-minutes> <pattern> <gt|gte|eq|ne|lt|lte> <number> <message...> [--notify <steamid64>]
				Send recurring messages and compare a named count capture in matching replies. Matches appear on the Monkey Business button by default. Add --notify <steamid64> to send Steam messages instead. The old form with <notify-steamid64|panel> before <interval-minutes> still works.
				""",
			"monkeywatchlist" => """
				Usage: monkeywatchlist
				List active message watches.
				""",
			"monkeywatchcancel" => """
				Usage: monkeywatchcancel <watch-id>
				Cancel an active message watch.
				""",
			"monkeywatchnotifications" => """
				Usage: monkeywatchnotifications
				Return recent panel-targeted watch notifications for the Monkey Business button.
				""",
			"mktwhitelist" => """
				Usage: mktwhitelist
				Return the saved item whitelist for the Monkey Business panel.
				""",
			"mktwhitelistsave" => """
				Usage: mktwhitelistsave <base64-json>
				Replace the saved item whitelist. Used by the Monkey Business panel.
				""",
			"mktpanelload" => """
				Usage: mktpanelload
				Return the saved panel data (settings, game names, last inventory) for the Monkey Business panel.
				""",
			"mktpanelsave" => """
				Usage: mktpanelsave <base64-json>
				Replace the saved panel data. Used by the Monkey Business panel.
				""",
			"mbinvread" => """
				Usage: mbinvread <steamid64> [maxItems] [maxAgeSeconds]
				Read one public inventory through a connected ASF bot and return the matchable items. The result is saved in the plugin folder.
				""",
			"mbinvauto" => """
				Usage: mbinvauto [on|off]
				Show or set the background refresh of old saved inventories. On by default.
				""",
			"mbprofiles" => """
				Usage: mbprofiles <steamid64,steamid64,...>
				Read the profile XML of up to 25 users: privacy, trade ban, limited account, VAC.
				""",
			_ => throw new ArgumentOutOfRangeException(nameof(command), command, "Unknown plugin command.")
		};

		return details + """


			Commands (Master access):
			mkt | Transfer unique items
			maxedtransfer | Transfer maxed-badge cards
			mktboosterinfo | Read booster packs and gems
			mktbooster | Craft booster packs
			mktboostergems | Pack or unpack gems
			mktboosterauto | Turn auto-craft on or off
			mktboosterautoadd | Add a game to auto-craft
			mktboosterautoremove | Remove a game from auto-craft
			mktboostershare | Turn gem sharing on or off
			mktaliasadd | Create alias
			mktaliaslist | List aliases
			mktaliasremove | Remove alias
			monkeywatch | Watch replies
			monkeywatchrepeat | Watch numeric replies
			monkeywatchlist | List watches
			monkeywatchcancel | Cancel watch
			monkeywatchnotifications | List panel notifications
			mktwhitelist | Load whitelist
			mktwhitelistsave | Save whitelist
			mktpanelload | Load panel data
			mktpanelsave | Save panel data
			mbinvread | Read inventory via ASF
			mbinvauto | Background refresh
			mbprofiles | Check profiles

			Use <command> --help for details.
			""";
	}
}
