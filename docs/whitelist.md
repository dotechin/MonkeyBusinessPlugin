# Transfer Whitelist

The plugin continues to honor `item-whitelist.json` during transfers. Matching non-booster items are skipped before transfer batches are built, including when `--force` is used. Booster packs are not filtered by the whitelist. Entries match on `realAppID`, `type`, and `classID`.

The old ASF whitelist commands (`mktwladd`, `mktwlist`, `mktwlremove`, and `mktwlclear`) have been removed. Use the Monkey Business panel in the browser userscript. It loads `item-whitelist.json` from the ASF plugin folder when it opens and saves changes to the file by itself through the plugin. Download and Load remain as backup.

[Install the Monkey Business userscript](https://raw.githubusercontent.com/dotechin/MonkeyBusinessPlugin/main/userscripts/steam-whitelist.user.js)

Install the link with Tampermonkey or another compatible userscript manager. Open ASF IPC `/commands` and use the monkey-head button to open the panel, then choose **Whitelist** to load your public Steam inventory and select entries. The plugin reads the saved whitelist when the panel opens. To use a newer plugin, restart ASF after you replace the DLL. **Download**, **Load**, and **Copy** still work as backup.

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
