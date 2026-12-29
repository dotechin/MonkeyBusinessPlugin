# Transfer Whitelist

The plugin continues to honor `item-whitelist.json` during transfers. Matching non-booster items are skipped before transfer batches are built, including when `--force` is used. Booster packs are not filtered by the whitelist. Entries match on `realAppID`, `type`, and `classID`.

The old ASF whitelist commands (`mktwladd`, `mktwlist`, `mktwlremove`, and `mktwlclear`) have been removed. Use the Monkey Business panel in the browser userscript. It loads `item-whitelist.json` from the ASF plugin folder when it opens and saves changes to the file by itself through the plugin. Download and Load remain as backup.

[Install the Monkey Business userscript](https://raw.githubusercontent.com/dotechin/MonkeyBusinessPlugin/main/userscripts/steam-whitelist.user.js)

Install the link with Tampermonkey or another compatible userscript manager. Open ASF IPC `/commands` and use the monkey-head button to open the panel, then choose **Whitelist** to load your public Steam inventory and select entries. The plugin reads the saved whitelist when the panel opens. To use a newer plugin, restart ASF after you replace the DLL. **Download**, **Load**, and **Copy** still work as backup.

The userscript writes the plugin's lower-camel-case JSON format and accepts existing lower-camel-case and PascalCase files. Keep `item-whitelist.json` next to the plugin DLL; the plugin reads it at transfer time and preserves corrupt-file backup behavior.

## Load your inventory

1. Open your Steam profile, go to **Inventory**, and copy the address at the top of the browser.
2. Paste the address in the **Inventory link** box in the **Whitelist** tab.
3. Make sure your inventory is public in Steam privacy settings.
4. Click **Load my inventory**.

Cards, backgrounds, and emoticons are all in your Steam inventory (app 753, context 6). The **Settings** card is at the top of the tab; click **Settings** in the top bar to open it. The choices under **Settings** only change what the panel shows in this browser. They do not change `item-whitelist.json`. Press **Connect Whitelist** one time and pick `item-whitelist.json` in your ASF plugins folder; after that the panel saves changes by itself.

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
