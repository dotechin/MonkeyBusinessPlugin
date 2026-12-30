# Monkey Business panel

The Monkey Business panel is part of the browser userscript. It is an extra way to use the plugin; all plugin commands still work.

## Open the panel

1. Install the [Monkey Business userscript](https://raw.githubusercontent.com/dotechin/MonkeyBusinessPlugin/main/userscripts/steam-whitelist.user.js) with Tampermonkey or another compatible userscript manager.
2. Open the ASF IPC `/commands` page.
3. Click the monkey-head button.

The userscript manager menu shows the same monkey-head icon as the button.

## Tabs

| Tab | What it does | More detail |
|---|---|---|
| Whitelist | Load your public inventory. Manage `item-whitelist.json`. The plugin saves changes to its ASF plugin folder. | [Transfer whitelist](whitelist.md) |
| Transfer | Send unique items from one bot to another. Shows a summary before it creates trade offers. | [Main commands](main-commands.md) |
| Maxed transfer | Send spare non-foil cards from level 5 badges. Event cards are skipped by default. | [Maxed transfer](maxedtransfer.md) |
| Boosters | Read gems and packs, and craft packs. | [Booster manager](booster-manager.md) |
| Card trades | **Settings** and one scan box with **Scan**. Status messages show below the scan row. | [Card finder](card-finder.md), [Dupe finder](dupe-finder.md) |
| Message watches | Create keyword or recurring numeric watches. List and cancel them. | [Steam message watches](message-watches.md) |
| Aliases | Create, list, remove, and run command shortcuts. | [Command aliases](command-aliases.md) |
| Steam Guard | Live 2FA codes for ASF bots with ASF 2FA active. Tall cards in two columns when they fit, drag to reorder, copy button, and 30-second timer. | |

## Steam Guard tab

The **Steam Guard** tab shows live 2FA codes for ASF bots that have ASF 2FA active. Each code is valid for 30 seconds, then ASF supplies the next code. Use the copy button to copy a code. Load bots first, then open the tab to read the codes.

The bot cards are tall, with equal heights. They sit in two columns when the panel is wide enough (720 px or more), so four bots form a 2x2 grid. On a narrower screen the cards use one column. Drag a card by its dotted grip to change the order. The card follows the pointer, and a dashed box shows the drop position. The order is saved in this browser (`swm-guard-order-v1`), so it stays after a reload. New bots go at the end of the list.

## Panel behavior

- **Load bots** fills the bot selectors and loads saved aliases and active watches.
- **Settings:** the top-bar **Settings** button opens the settings card for the active tab. The **Whitelist** and **Card trades** tabs each have a hidden settings card at the top of the tab. On the other tabs, the button is greyed out and shows "No settings for this tab" on hover.
- **IPC password:** read from the `?password=` URL when present, or type it in the panel. Masked. Kept only in this browser tab.
- **API key:** masked. Kept only in this browser tab. Cleared when the panel closes. A trade link is replaced by the plain SteamID after a scan starts.
- **Saved data:** settings, game names, and the last inventory are saved with the plugin in `panel-data.json` in the ASF plugin folder. Secrets are not saved. Find dupes also saves inventory reads in `inventory-cache` in the same folder. The **Card trades** **Settings** card values are saved in this browser when you click **Done**.
- **Notifications:** need the plugin DLL with the `monkeywatchnotifications` command. Restart ASF after a plugin update.
- **Find dupes fast scan:** needs the plugin DLL with the `mbinvread`, `mbinvauto`, and `mbprofiles` commands. With an older plugin, the panel uses the browser read.
- If ASF rejects the IPC password, use the original password rather than a stored hash. Avoid repeated attempts.
- **Cards:** the card trades rules are in [Card finder](card-finder.md) and [Dupe finder](dupe-finder.md).
- **Game names** come from your badge sets, names saved in this browser, and for other games the Steam store catalog (up to 50 games per request), the Steam store page, or the Steam Community page. Names are saved in this browser, so later scans do not ask Steam again.
- **Help text:** the panel uses short lines with a `?` mark. Hover or focus the `?` mark to read the tooltip. Full details are in the docs.
