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
- Logs inventory and transfer failures through ASF logging

## Monkey Business panel

Install the [Monkey Business userscript](https://raw.githubusercontent.com/dotechin/MonkeyBusinessPlugin/main/userscripts/steam-whitelist.user.js) with Tampermonkey or another compatible userscript manager. On the ASF IPC `/commands` page, the monkey-head button opens a panel for unique-item transfers, maxed-badge transfers, message watches, command aliases, Steam Guard codes, card finding, and whitelist management. The **Steam Guard** tab shows live 2FA codes for ASF bots that have ASF 2FA active, with each bot's Steam avatar, a copy button for each code, and a 30-second timer. The **Card trades** tab has one shared **Settings** card and two scan cards. The **Settings** card holds the free Steam Web API key and the offer message for both scans. The **One user** card reads another user's public inventory, compares it with the trading cards missing from your Steam badges, and builds a trade offer that you review and confirm. It needs a trade link for users who are not your Steam friends. The **Find dupes** card scans ASF STM bots from the public ASF bot list, when you give a group link or name, members of that Steam group, and, when you tick **Steam friends**, your own Steam friends list with a **Max friends** limit (default 100; `0` scans all friends; your friends list must be public). It reads each user's public inventory and finds trades that help both sides: cards and foils missing from your badges, cards the other side holds as duplicates, and duplicate backgrounds and emoticons on both sides. It reuses the shared API key and starts with a quick first pass: it reads one page of each inventory and drops private inventories, inventories over the item limit, and failed reads before the full scan. The full scan reads 6 inventories at the same time, retries when Steam asks to slow down, skips private or very large inventories, and has a **Stop** button. It saves each scanned inventory in the browser for 1 hour and shares that saved copy between all tabs of the panel, so later scans read those inventories from the cache and ask Steam again only after the saved copy is 1 hour old. ASF bots, group members and friends go into one combined scan list, and each user is scanned only one time even when a bot is also in the group or a group member is also your friend. Results show the items you can receive and give, with up to 256 items ticked per side, and you send the offer from your account. Bots already have a trade token; for group members without one, paste their trade link. The **Get key** button next to the API key box reads the key of the Steam account that is signed in to this browser. The card finder accepts a profile link, an inventory link, a trade link, a SteamID64, an account ID, a Steam2 or Steam3 ID, or a vanity ID, and shows all ID forms of the other user. The scan checks only the badge sets of games where the other user has a tradable card, and reads several sets at the same time. It also reads the other user's badges and ticks the cards they need from your inventory, so trades can cross badge sets. Results show card pictures in tiles, grouped per game, in two side-by-side lists: **Cards you need** and **Cards you give**. Game names come from your badge sets, from game names already saved in this browser, and for other games from the Steam store catalog (up to 50 games in one request), the Steam store page, or the game's Steam Community page. Game names are saved in this browser after each request, so later scans do not ask Steam again for them. The script icon in the userscript manager menu is the same monkey head as the Monkey Business button.

Use **Load bots** to populate the selectors and load the saved alias and active-watch lists from the plugin. The plugin loads `item-whitelist.json` from its ASF plugin folder when the panel opens and saves whitelist changes to that file by itself. Download and Load remain available as backup. If ASF IPC has a password configured, the panel uses it from the current `?password=` URL when present; otherwise, enter it in the panel. The password field is masked and ignores browser password managers. The panel keeps the password only in the current browser tab, so a page reload still works; the password is not written to disk. The ASF IPC password and the card finder Steam Web API key are masked text boxes. Both stay only in the current browser tab until the browser tab closes. The IPC password stays in its box when the panel closes, so you do not need to type it again. The panel clears the API key box when it closes. A trade link is replaced by the plain SteamID after a scan starts, so its token does not stay in the box. The panel saves its settings, game names and last loaded inventory with the plugin in `panel-data.json` in the ASF plugin folder, and loads them on startup. Secrets are never part of this data. Transfer actions show a confirmation before creating trade offers.

Panel notifications require the installed plugin DLL to include the `monkeywatchnotifications` command. After updating the plugin, restart ASF; updating the userscript alone cannot add plugin commands. If ASF rejects the IPC password, use the original password rather than a stored hash and avoid repeated attempts.

The panel is an additional way to use the plugin, not a replacement for the classic ASF command workflow documented below. Existing commands remain available.

## Commands

All plugin commands require **Master** access.

| Area | Command | Description |
|---|---|---|
| Transfer | `mkt <bot1> <bot2> [gameID] [modes] [--force\|-f]` | Send eligible unique items from one bot to another. |
| Transfer | `maxedtransfer BotA BotB [--include-events]` or `maxedtransfer BotB [--include-events]` | Send non-foil cards from maxed badges; event cards are ignored unless `--include-events` is given. The one-bot form uses the bot receiving the command as the source. |
| Transfer | `mktmaxedinfo BotA [--include-events]` | Return maxed badge and ready card counts for the Monkey Business panel. |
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

Use `<command> --help` (or `-h`) for command-specific usage and a compact overview. Help flags are recognized only immediately after the command. See the documentation below for behavior, examples, and constraints.

Whitelist entries are still enforced during transfers, but are managed with the browser userscript rather than ASF commands. Install the [Monkey Business userscript](https://raw.githubusercontent.com/dotechin/MonkeyBusinessPlugin/main/userscripts/steam-whitelist.user.js) with Tampermonkey or another compatible userscript manager. Keep `item-whitelist.json` next to the plugin DLL; see the [whitelist migration guide](docs/migration.md#switching-to-the-browser-whitelist-manager).

## Component versions (reference)

| Component | Version | Version metadata |
|---|---:|---|
| Monkey Business Plugin | `4.0.0` | [`MonkeyBusinessPlugin.csproj`](MonkeyBusinessPlugin.csproj) |
| Monkey Business userscript | `2.8.0` | [`steam-whitelist.user.js`](userscripts/steam-whitelist.user.js) |

## Documentation

- [Main commands](docs/main-commands.md)
- [Maxed transfer](docs/maxedtransfer.md)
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
