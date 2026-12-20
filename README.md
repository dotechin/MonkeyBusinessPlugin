# MonkeyTransferPlugin

MonkeyTransferPlugin is an ArchiSteamFarm plugin that transfers eligible Steam Community items (app **753**, context **6**) from one ASF bot to another.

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
- `maxedtransfer` moves spare non-foil trading cards from maxed (level 5) badges to another bot
- Logs inventory and transfer failures through ASF logging

## Monkey Business panel (planned)

A unified browser panel is planned for the ASF IPC Commands page, building on the existing whitelist manager userscript. A monkey-head button will open the panel, bringing transfers, maxed transfers, whitelist management, aliases, and message watches together in one interface.

The panel is intended as an additional way to use the plugin, not a replacement for the classic ASF command workflow documented below. Existing commands will remain available.

## Commands

All plugin commands require **Master** access.

| Area | Command | Description |
|---|---|---|
| Transfer | `mkt <bot1> <bot2> [gameID] [modes] [--force\|-f]` | Send eligible unique items from one bot to another. |
| Transfer | `maxedtransfer BotA BotB` or `maxedtransfer BotB` | Send non-foil cards from maxed badges; the one-bot form uses the bot receiving the command as the source. |
| Aliases | `mktaliasadd <alias> <command> [arguments]` | Create a shortcut for a supported ASF or plugin command. |
| Aliases | `mktaliaslist` | List saved shortcuts. |
| Aliases | `mktaliasremove <alias>` | Remove a shortcut. |
| Message watches | `monkeywatch <bot> <recipient-steamid64> <notify-steamid64> <minutes> <keyword,keyword> <message...>` | Send a message and watch for keyword matches. |
| Message watches | `monkeywatchrepeat <bot> <recipient-steamid64> <notify-steamid64> <interval-minutes> <timeout-minutes> <pattern> <gt\|gte\|eq\|ne\|lt\|lte> <number> <message...>` | Send a recurring message and evaluate numeric replies. |
| Message watches | `monkeywatchlist` | List active watches. |
| Message watches | `monkeywatchcancel <watch-id>` | Cancel a watch. |

Use `<command> --help` (or `-h`) for command-specific usage and a compact overview. Help flags are recognized only immediately after the command. See the documentation below for behavior, examples, and constraints.

Whitelist entries are still enforced during transfers, but are now managed with the browser userscript rather than ASF commands. [Install the Steam Whitelist Manager userscript](https://raw.githubusercontent.com/dotechin/MonkeyTransferPlugin/main/userscripts/steam-whitelist.user.js) with Tampermonkey or another compatible userscript manager. Keep `item-whitelist.json` next to the plugin DLL; see the [whitelist migration guide](docs/migration.md#switching-to-the-browser-whitelist-manager).

## Component versions (reference)

| Component | Version | Version metadata |
|---|---:|---|
| MonkeyTransferPlugin | `3.3.0` | [`MonkeyTransferPlugin.csproj`](MonkeyTransferPlugin.csproj) |
| Steam Whitelist Manager userscript | `2.4.9` | [`steam-whitelist.user.js`](userscripts/steam-whitelist.user.js) |

## Documentation

- [Main commands](docs/main-commands.md)
- [Maxed transfer](docs/maxedtransfer.md)
- [Command aliases](docs/command-aliases.md)
- [Steam message watches](docs/message-watches.md)
- [Transfer whitelist and browser manager](docs/whitelist.md)
- [Browser whitelist userscript](userscripts/steam-whitelist.user.js)
- [Migration from UniqueItemTransferPlugin](docs/migration.md)
- [Notes](docs/notes.md)

## Build

Requires the .NET 11 SDK. This version of the plugin is compatible with ASF 7 and is not compatible with ASF 6.

```bash
dotnet restore
dotnet build -c Release
```

Run the focused alias tests with `dotnet run --project Tests/CommandAliases.Tests.csproj -c Release`.

## License

Apache License 2.0
