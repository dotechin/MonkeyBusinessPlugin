# Transfer Whitelist

The plugin continues to honor `item-whitelist.json` during transfers. Matching non-booster items are skipped before transfer batches are built, including when `--force` is used. Booster packs are not filtered by the whitelist. Entries match on `realAppID`, `type`, and `classID`.

The ASF whitelist commands (`mktwladd`, `mktwlist`, `mktwlremove`, and `mktwlclear`) have been removed. Manage the file with the Monkey Business browser userscript:

[Install the Monkey Business userscript](https://raw.githubusercontent.com/dotechin/MonkeyTransferPlugin/main/userscripts/steam-whitelist.user.js)

Install the link with Tampermonkey or another compatible userscript manager. Open ASF IPC `/commands` and use the monkey-head button to open the panel, then choose **Whitelist** to load your public Steam inventory and select entries. In Chromium-based browsers that support the File System Access API, connect the userscript directly to `item-whitelist.json` in the ASF plugins folder. Otherwise, use **Load**, **Download**, or **Copy** to transfer the JSON manually.

The userscript writes the plugin's lower-camel-case JSON format and accepts existing lower-camel-case and PascalCase files. Keep `item-whitelist.json` next to the plugin DLL; the plugin reads it at transfer time and preserves corrupt-file backup behavior.

```json
{
  "entries": [
    {
      "realAppID": 730,
      "type": "TradingCard",
      "classID": 1234567890,
      "name": "Optional item name"
    }
  ]
}
```

When whitelist entries are matched during a transfer, the output includes the number of unique transfer candidates skipped.
