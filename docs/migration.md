# Migration guide

## From MonkeyTransferPlugin (3.x)

Stop ASF, remove the old `MonkeyTransferPlugin.dll` and its `.deps.json` from the plugin directory, and install `MonkeyBusinessPlugin.dll` and its `.deps.json` there. Do not load both versions. Keep `item-whitelist.json`, `command-aliases.json`, and `panel-data.json` in that same directory to retain existing data, then restart ASF. Back up these files before moving them to a different directory.

Commands and their arguments do not change. The GitHub repository is now `dotechin/MonkeyBusinessPlugin`; links to the old repository redirect to the new one. Update the userscript from the new raw link.

## From UniqueItemTransferPlugin

Stop ASF, remove the old `UniqueItemTransferPlugin.dll` and its `.deps.json` from the plugin directory, and install `MonkeyBusinessPlugin.dll` and its `.deps.json` there. Do not load both versions. Keep `item-whitelist.json` and `command-aliases.json` in that same directory to retain existing data, then restart ASF. Back up these files before moving them to a different directory.

The `unique` command is now `mkt`. Alias-management commands use the `mktalias` prefix instead of `uniqalias`. Existing saved aliases for the old transfer command are translated when loaded and saved in the new form the next time aliases are changed. Aliases targeting removed whitelist commands are ignored; see the migration steps below. An existing alias whose name matches a new command is shadowed by that command; list and remove it with the alias manager. `maxedtransfer` is unchanged.

## Switching to the browser whitelist manager

The plugin no longer provides `mktwladd`, `mktwlist`, `mktwlremove`, or `mktwlclear`. Its transfer-time whitelist filtering is unchanged. Existing `item-whitelist.json` files remain supported and should stay next to `MonkeyBusinessPlugin.dll`.

1. Back up `item-whitelist.json` before upgrading.
2. Install the [Monkey Business userscript](https://raw.githubusercontent.com/dotechin/MonkeyBusinessPlugin/main/userscripts/steam-whitelist.user.js) in Tampermonkey or another compatible userscript manager.
3. Open the ASF IPC `/commands` page, open the panel with its monkey-head button, and select **Whitelist** to load and manage inventory entries.
4. In a Chromium-based browser with File System Access API support, connect directly to the existing `item-whitelist.json`. In other browsers, use **Load** to import the existing file and **Download** or **Copy** to export the updated JSON over the existing file.
5. Confirm the file remains in the plugin directory. The plugin reads it during transfers; it does not need ASF whitelist management commands enabled.

The userscript accepts both lower-camel-case and PascalCase JSON, so existing whitelist files do not need a format conversion. Legacy alias entries targeting removed whitelist commands are skipped during alias loading and are removed from the alias file the next time aliases are saved.
