# Monkey Business Plugin

Monkey Business is an ArchiSteamFarm plugin (package: `MonkeyBusinessPlugin`) that transfers eligible Steam Community items (app **753**, context **6**) between ASF bots.

## Features

- Transfers only items the destination bot does **not** already own for cards, backgrounds, and emoticons
- Transfers booster packs without checking whether the destination bot already owns matching packs
- Filters transfers by Steam game ID and item type
- Optional `--force` or `-f` mode to transfer all eligible source items without checking destination ownership
- Supports item-type filters for:
  - `cards`
  - `backgrounds (bgs)`
  - `emoticons (ems)`
  - `boosters (bps)`
- Splits large transfers into safe batches of **256** items per trade
- Skips non-booster items listed in `item-whitelist.json` during transfers
- Includes a browser userscript for creating and managing `item-whitelist.json` from the ASF IPC Commands page
- Supports persistent shortcuts for ASF and plugin commands and their arguments
- Sends Steam chat messages and watches replies for keywords or recurring numeric checks
- `maxedtransfer` moves spare non-foil trading cards from maxed (level 5) badges to another bot; event cards such as sale and award cards are ignored by default
- Sends an exact gem amount between bots with `mkt <bot1> <bot2> ... gems:<amount>`; gem stacks can be split
- Logs inventory and transfer failures through ASF logging
- Booster manager tab: craft booster packs with gems, view owned booster packs, and opt in to share the missing gems for one pack from another bot
- Find dupes scan reads inventories through a connected ASF bot, keeps a saved copy in the plugin folder, and checks profiles for private, banned, trade-banned, and limited accounts first

## Monkey Business panel

Install the [Monkey Business userscript](https://raw.githubusercontent.com/dotechin/MonkeyBusinessPlugin/main/userscripts/steam-whitelist.user.js) with Tampermonkey or another compatible userscript manager. On the ASF IPC `/commands` page, the monkey-head button opens the panel. The panel is an extra way to use the plugin; all commands below still work.

### Tabs

| Tab | What it does |
|---|---|
| Whitelist | Load your public inventory. Manage `item-whitelist.json`. The plugin saves changes to its ASF plugin folder. |
| Transfer | Send unique items from one bot to another. Shows a summary before it creates trade offers. |
| Maxed transfer | Send spare non-foil cards from level 5 badges. Event cards are skipped by default. |
| Boosters | Read gems and packs, and craft packs. |
| Card trades | **Settings** and one scan box with **Scan**. Status messages show below the scan row. |
| Message watches | Create keyword or recurring numeric watches. List and cancel them. |
| Aliases | Create, list, remove, and run command shortcuts. |
| Steam Guard | Live 2FA codes for ASF bots with ASF 2FA active. Two-column cards, drag to reorder, copy button, and 30-second timer. |

### Panel details

- [Monkey Business panel](docs/panel.md): panel behavior, saved data, and secrets.
- [Booster manager](docs/booster-manager.md): gems, sacks, crafts, and the auto-craft queue.
- [Card finder](docs/card-finder.md) and [Dupe finder](docs/dupe-finder.md): the **Card trades** tab.
- [Transfer whitelist](docs/whitelist.md): the **Whitelist** tab and `item-whitelist.json`.

## Commands

All plugin commands require **Master** access.

| Area | Command | Description |
|---|---|---|
| Transfer | `mkt <bot1> <bot2> [gameID] [modes] [--force\|-f] [gems:<amount>]` | Send eligible unique items from one bot to another. Add `gems:<amount>` to send exactly that many tradable gems. |
| Transfer | `maxedtransfer BotA BotB [--include-events]` or `maxedtransfer BotB [--include-events]` | Send non-foil cards from maxed badges; event cards are ignored unless `--include-events` is given. The one-bot form uses the bot receiving the command as the source. |
| Transfer | `mktmaxedinfo BotA [--include-events]` | Return maxed badge and ready card counts for the Monkey Business panel. |
| Boosters | `mktboosterinfo <bot>` | Return gem balance, owned booster packs and craftable booster packs for the Monkey Business panel. |
| Boosters | `mktbooster <bot> <appID> [count]` | Craft booster packs with gems for one game. `count` defaults to 1 and can be at most 100. |
| Boosters | `mktboostergems <bot> <pack\|unpack>` | Pack gems into sacks of 1000 gems, or unpack sacks of gems into gems. |
| Boosters | `mktboosterauto <bot> <on\|off>` | Turn automatic booster crafting on or off for one bot. |
| Boosters | `mktboosterautoadd <bot> <appID>` | Add a game to the automatic booster craft queue. |
| Boosters | `mktboosterautoremove <bot> <appID>` | Remove a game from the automatic booster craft queue. |
| Boosters | `mktboostershare <bot> <on\|off>` | Turn gem sharing for booster crafting on or off for one bot. Off by default. |
| Aliases | `mktaliasadd <alias> <command> [arguments]` | Create a shortcut for a supported ASF or plugin command. |
| Aliases | `mktaliaslist` | List saved shortcuts. |
| Aliases | `mktaliasremove <alias>` | Remove a shortcut. |
| Message watches | `monkeywatch <bot> <recipient-steamid64> <minutes> <keyword,keyword> <message...> [--notify <steamid64>]` | Send a message and watch for keyword matches. Matches show on the Monkey Business button by default. Add `--notify` for a Steam message. The older form with `<notify-steamid64\|panel>` before the timeout still works. |
| Message watches | `monkeywatchrepeat <bot> <recipient-steamid64> <interval-minutes> <timeout-minutes> <pattern> <gt\|gte\|eq\|ne\|lt\|lte> <number> <message...> [--notify <steamid64>]` | Send a recurring message and evaluate numeric replies. Matches show on the button by default. Add `--notify` for a Steam message. The older form with `<notify-steamid64\|panel>` before the interval still works. |
| Message watches | `monkeywatchlist` | List active watches. |
| Message watches | `monkeywatchcancel <watch-id>` | Cancel a watch. |
| Message watches | `monkeywatchnotifications` | List recent panel notifications. |
| Whitelist | `mktwhitelist` | Return the saved whitelist for the Monkey Business panel. |
| Whitelist | `mktwhitelistsave <base64-json>` | Replace the saved whitelist. Used by the Monkey Business panel. |
| Panel data | `mktpanelload` | Return the saved panel data (settings, game names, last inventory) for the Monkey Business panel. |
| Panel data | `mktpanelsave <base64-json>` | Replace the saved panel data. Used by the Monkey Business panel. |
| Card trades | `mbinvread <steamid64> [maxItems] [maxAgeSeconds]` | Read one public inventory through a connected ASF bot and return the matchable items. The result is saved in `inventory-cache` in the ASF plugin folder. |
| Card trades | `mbinvauto [on\|off]` | Show or set the background refresh of old saved inventories. On by default. |
| Card trades | `mbprofiles <steamid64,steamid64,...>` | Read the profile XML of up to 25 users: privacy, trade ban, limited account, VAC. |

Use `<command> --help` (or `-h`) for command-specific usage and a compact overview. Help flags are recognized only immediately after the command. See the documentation below for behavior, examples, and constraints.

Whitelist entries are still enforced during transfers, but are managed with the browser userscript rather than ASF commands. Install the [Monkey Business userscript](https://raw.githubusercontent.com/dotechin/MonkeyBusinessPlugin/main/userscripts/steam-whitelist.user.js) with Tampermonkey or another compatible userscript manager. Keep `item-whitelist.json` next to the plugin DLL; see the [whitelist migration guide](docs/migration.md#switching-to-the-browser-whitelist-manager).

## Component versions (reference)

| Component | Version | Version metadata |
|---|---:|---|
| Monkey Business Plugin | `4.2.20` | [`MonkeyBusinessPlugin.csproj`](MonkeyBusinessPlugin.csproj) |
| Monkey Business userscript | `2.10.23` | [`steam-whitelist.user.js`](userscripts/steam-whitelist.user.js) |

## Documentation

- [Main commands](docs/main-commands.md)
- [Monkey Business panel](docs/panel.md)
- [Maxed transfer](docs/maxedtransfer.md)
- [Booster manager](docs/booster-manager.md)
- [Card finder](docs/card-finder.md)
- [Dupe finder](docs/dupe-finder.md)
- [Command aliases](docs/command-aliases.md)
- [Steam message watches](docs/message-watches.md)
- [Transfer whitelist and browser manager](docs/whitelist.md)
- [Monkey Business userscript](userscripts/steam-whitelist.user.js)
- [Migration guide](docs/migration.md)
- [Notes](docs/notes.md)

## Build

Requires the .NET 11 SDK. This version of the plugin is compatible with ASF 7 and is not compatible with ASF 6.

```bash
dotnet restore
dotnet build -c Release
```

Run the focused alias tests with `dotnet run --project Tests/CommandAliases.Tests.csproj -c Release`.

## Release

Bump the version in `MonkeyBusinessPlugin.csproj`, update `CHANGELOG.md` and the version table above, then run this in Git Bash (or bash):

```bash
scripts/release.sh
```

The script reads the version from `MonkeyBusinessPlugin.csproj`. It runs the build and tests, commits all changes, pushes the branch, and creates and pushes the version tag. The tag push starts the Publish workflow. To set the commit message, pass it as the first argument: `scripts/release.sh "Add new feature"`. The script adds `[skip version bump]` so the Auto Version Bump workflow does not bump the version again.

## License

Apache License 2.0
