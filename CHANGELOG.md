# Changelog

All notable changes to Monkey Business Plugin will be documented here.

## [4.2.25] — 2026-12-31

### Fixed
- Panel: the new **Whitelist** **Settings** box was named **Show whitelist** by mistake. It is now **Show inventory** and shows or hides the loaded inventory list, also after the panel loads the saved inventory on open. The old saved value is read as the new one. The choice still saves in this browser and in `panel-data.json` in the ASF plugin folder.
- Userscript updated to `2.10.28`.

## [4.2.24] — 2026-12-31

### Added
- Panel: the **Whitelist** **Settings** card has a new **Show whitelist** box. When it is off, items in the whitelist are hidden in the inventory list, also after the panel loads the saved inventory on open. The choice saves in this browser and in `panel-data.json` in the ASF plugin folder.
- Panel: the **Card trades** settings now save in `panel-data.json` in the ASF plugin folder too, the same way as the **Whitelist** settings. The offer message, trade rules, scan sources, group link, limits, and item types sync between browsers and PCs that use the same ASF plugin folder. The Steam Web API key stays in this browser tab and is not saved.
- Panel: the **Whitelist** card has new **Download backup** and **Load backup** buttons. They save and load one file (`monkey-business-backup.json`) with the whitelist, **Whitelist** settings, **Card trades** settings and trade rules, and saved game names. Use it to move your setup to another PC without sharing the ASF plugin folder. Load backup also saves the data to this PC's browser and ASF plugin folder.
- Userscript updated to `2.10.27`.

## [4.2.23] — 2026-12-31

### Changed
- Panel: the **Card trades** scan of one user now reads both inventories through a connected ASF bot when the plugin has the `mbinvread` command, the same fast path as **Find dupes**. It uses the saved copy in `inventory-cache` for 1 hour, so a new scan of the same user does not read the inventory again. The browser read stays as a fallback for an older plugin or no logged-on ASF bot.
- Panel: badge card set pages are kept in this browser tab for 30 minutes, so a new scan skips the sets it already read. This covers both the scan of one user and **Find dupes**. When Steam says "slow down" or fails, the panel now waits 1, 2, or 3 seconds and tries the set page again, up to 4 tries.
- Userscript updated to `2.10.24`.

## [4.2.22] — 2026-12-31

### Fixed
- Plugin: the startup log line now shows the real plugin version, for example `Monkey Business Plugin v4.2.22 loaded.` It used to show only the assembly version, for example `4.2.0.0`.

### Changed
- Release: the release page has the userscript file `steam-whitelist-2.10.23.user.js` next to the plugin zip. The userscript did not change in this release.

## [4.2.21] — 2026-12-31

### Changed
- Release: the release page now has the userscript file `steam-whitelist-2.10.23.user.js` next to the plugin zip, so one release page has both downloads. GitHub locked the `4.2.20` tag after the release was deleted, so this release uses the new version `4.2.21`. Code changes are the same as `4.2.20`.

## [4.2.20] — 2026-12-30

### Changed
- Panel: the **Card trades** **Settings** card now saves its values when you click **Done**. The offer message, scan sources, group link, limits, and item types stay in this browser. The API key stays in this browser tab.

### Fixed
- Panel: Find dupes no longer fails with the error `list is not defined` after it reads the users to scan. Userscript updated to `2.10.23`.

## [4.2.19] — 2026-12-30

### Added
- Plugin: new `mbinvread`, `mbinvauto`, and `mbprofiles` commands for the Card trades scan. `mbinvread` reads one public inventory through a connected ASF bot session instead of the browser, returns only matchable items, and saves the result in `inventory-cache` in the ASF plugin folder. `mbinvauto` turns the background refresh of old saved inventories on or off (on by default, one read every 4 seconds when a bot is logged on). `mbprofiles` reads the small profile XML pages for up to 25 users: privacy, trade ban, limited account, and VAC.
- Panel: Find dupes now uses the ASF bot path when the plugin has the new commands. Saved inventories younger than 1 hour come from the plugin cache on disk, shared by all browsers. The browser read stays as a fallback for an older plugin or no logged-on bot.
- Panel: Find dupes checks profiles first and skips private or friends-only profiles, trade-banned accounts, limited accounts, community-banned accounts, and economy-banned accounts before any inventory read. Profile results are kept for 30 minutes.
- Panel: the final scan line now shows real skip reasons: profile private, banned, trade banned, limited account, private inventory, over item limit, without matchable items, rate limited by Steam, Steam busy, timed out, no answer, and failed. The status line shows the last real error text.
- Panel Settings: new box **Keep saved inventories fresh in the background**.
- Userscript updated to `2.10.21`.

## [4.2.18] — 2026-12-29

### Changed
- Panel: in the **Card trades** tab, the scan status and progress messages now show on their own line below the scan row, not next to the **Scan** button. Userscript updated to `2.10.20`.

## [4.2.17] — 2026-12-29

### Changed
- Panel: the **Card trades** tab now has only one scan box and one **Scan** button on the same line. The **Card Scanner** heading, the text below it, the box label, the notes, and the tooltips are gone. The placeholder text in the box explains the scan. Userscript updated to `2.10.19`.

## [4.2.16] — 2026-12-29

### Changed
- Panel: the **Card trades** tab is now one clean card. The **Settings** section and the **Card Scanner** section no longer sit in their own cards, and the result columns no longer sit in cards. The **Their profile, trade link, or ID** box now shows the placeholder "Leave empty to find dupes or paste steamID, vanity ID or trade link". Userscript updated to `2.10.18`.

## [4.2.15] — 2026-12-29

### Changed
- Panel: the **One user** and **Find dupes** cards in the **Card trades** tab are now one **Card Scanner** card with one **Scan** button. A filled **Their profile, trade link, or ID** box scans that one user. An empty box runs **Find dupes** with the sources and item types in **Settings**. The **Stop** button shows only during a **Find dupes** scan. Userscript updated to `2.10.17`.

## [4.2.14] — 2026-12-29

### Changed
- Panel: the **Find dupes** sources, limits, and item types moved from the **Find dupes** card into the **Card trades** **Settings** card. Click **Settings** in the top bar to change them. The **Find dupes** card now holds only the **Scan for dupes** and **Stop** buttons. Userscript updated to `2.10.16`.

## [4.2.13] — 2026-12-29

### Changed
- Panel: the top-bar **Settings** button now works only on the **Whitelist** and **Card trades** tabs. On the other tabs it is greyed out and shows the note "No settings for this tab" on hover. It no longer opens the **Whitelist** tab from those tabs. Userscript updated to `2.10.15`.

## [4.2.12] — 2026-12-29

### Changed
- Panel: the **Card trades** tab now uses the same **Settings** card design as the **Whitelist** tab. The card is hidden at the top of the tab. Click **Settings** in the top bar to open it, and click **Done** to close it. On other tabs, **Settings** still opens the **Whitelist** tab and its settings card. Userscript updated to `2.10.14`.

## [4.2.11] — 2026-12-29

### Changed
- Panel: in the **Whitelist** tab, the **Settings** card now sits above the inventory card. When you click **Settings** in the top bar, the card opens at the top of the tab, so you do not need to scroll past your inventory. Userscript updated to `2.10.13`.

## [4.2.10] — 2026-12-28

### Changed
- Panel: **Steam Guard** cards are about twice as tall, with larger avatars and codes. They stay on the same line when the panel is wide enough, and use one line when it is narrow.
- Panel: dragging a **Steam Guard** card is smoother. The card follows the pointer, and a dashed box shows where it will go. Release to drop it there. Userscript updated to `2.10.12`.

## [4.2.9] — 2026-12-28

### Added
- Boosters: new **Allow gems from other bots** switch. It is off by default. When it is on and the bot lacks gems for one booster pack, the plugin sends only the missing amount from one other online bot with tradable gems. Manual **Craft** runs on the next click after the trade is accepted; auto-craft runs at the next 5-minute check. The plugin does not send another share while one is pending. New command: `mktboostershare <bot> <on|off>`. Userscript updated to `2.10.11`.

## [4.2.8] — 2026-12-28

### Fixed
- Panel: in the **Boosters** tab, the output box stays on the same line as the bot list and **Read boosters**, at the top of that line. It no longer moves below the bot list on normal screens. Userscript updated to `2.10.10`.

## [4.2.7] — 2026-12-28

### Changed
- Panel: in the **Boosters** tab, the bot list is smaller and moved to the bottom. It now shares one line with the **Read boosters** button and the output box. Userscript updated to `2.10.9`.

## [4.2.6] — 2026-12-28

### Changed
- Panel: the **Steam Guard** tab now shows bot cards in two columns, so four bots sit in a tidy 2x2 grid. Drag a card by its dotted grip to change the order. The order is saved in this browser, and new bots go at the end. Userscript updated to `2.10.8`.

## [4.2.5] — 2026-12-27

### Added
- Transfer: send an exact gem amount between bots with `mkt <bot1> <bot2> ... gems:<amount>`, for example `mkt MAIN DEPOSIT gems:1200`. The plugin splits gem stacks when needed, uses whole sacks only for full 1000-gem parts, and sends only tradable gems. The **Transfer** tab has a new **Gems** item type and a **Gems to send** amount box.

### Removed
- Panel: the **Pack gems** and **Unpack sacks** buttons are gone from the **Boosters** tab. The `mktboostergems` command still works. Userscript updated to `2.10.7`.

## [4.2.4] — 2026-12-27

### Changed
- Panel: in the **Boosters** tab, the **Read boosters** button is now on the same line as the bot list, at the right corner. **Pack gems** and **Unpack sacks** stay on the line below. Userscript updated to `2.10.6`.

## [4.2.3] — 2026-12-26

### Changed
- Panel: the other tabs now use short help lines with short `?` tooltips. The long help text moved to the docs: [Main commands](docs/main-commands.md) for **Transfer**, [Maxed transfer](docs/maxedtransfer.md), [Card finder](docs/card-finder.md) and [Dupe finder](docs/dupe-finder.md) for **Card trades**, [Steam message watches](docs/message-watches.md), [Command aliases](docs/command-aliases.md), [Transfer whitelist](docs/whitelist.md), and [Monkey Business panel](docs/panel.md) for **Steam Guard** and panel behavior. Userscript updated to `2.10.5`.
- Docs: the whitelist, message watches, aliases, transfer, and panel pages now include the details that were in the panel help text.

## [4.2.2] — 2026-12-26

### Added
- Panel: the **Boosters** auto-craft queue now tracks the 24-hour booster craft cooldown for each game and bot. After a craft, or when Steam shows the game as not available with an end time, the plugin saves the cooldown end in `booster-auto.json`. Until then the auto-craft check skips the game, and the auto list shows **Available again** with the local time. A manual **Craft** on the same bot and game sets the same cooldown. Userscript updated to `2.10.4`.
- Docs: [Booster manager](docs/booster-manager.md) now describes the cooldown tracking and the **Available again** label.

## [4.2.1] — 2026-12-26

### Changed
- README: the **Monkey Business panel** section is shorter. The tab table stays in the README, and the long panel details moved to `docs/panel.md`, [Booster manager](docs/booster-manager.md), [Card finder](docs/card-finder.md), and [Dupe finder](docs/dupe-finder.md).
- Panel: the **Boosters** tab text is shorter. The full details are in [Booster manager](docs/booster-manager.md). Userscript updated to `2.10.3`.
- New doc: [Monkey Business panel](docs/panel.md) with the panel behavior notes, saved data, and help text rules.

### Fixed
- Docs: [Booster manager](docs/booster-manager.md) now gives the 24-hour per-game craft cooldown in place of the weekly limit.

## [4.2.0] — 2026-12-25

### Added
- Panel: new **Boosters** tab (userscript `2.10.2`). Choose a bot and click **Read boosters** to see its gem balance, sacks of gems, owned booster packs, and the games that can make booster packs now. Use **Craft** to make booster packs with gems, with a confirm box that shows the total cost. Use **Pack gems** to turn gem stacks of 1000 or more into sacks of gems, and **Unpack sacks** to turn sacks back into gems.
- New commands: `mktboosterinfo <bot>` returns gem and booster data for the panel; `mktbooster <bot> <appID> [count]` crafts booster packs with gems; `mktboostergems <bot> <pack|unpack>` packs or unpacks gems. `count` defaults to 1 and can be at most 100.
- Panel: the **Boosters** tab now has an automatic craft queue. Click **Auto** on a game to add it to the queue for the chosen bot. Tick **Keep crafting selected packs for this bot** to turn the queue on. The plugin checks the queue every 5 minutes and crafts one pack per selected game when gems are enough. The queue and last status stay in `booster-auto.json` in the plugin folder. Remove a game with **Remove**.
- New commands: `mktboosterauto <bot> <on|off>` turns the automatic craft queue on or off; `mktboosterautoadd <bot> <appID>` adds a game; `mktboosterautoremove <bot> <appID>` removes a game.
- New doc: [Booster manager](docs/booster-manager.md).

### Changed
- Panel: all tab buttons now have the same width in a four-column grid, or two columns on small screens, so the **Boosters** tab fits cleanly. Userscript updated to `2.10.2`.
- README: the Monkey Business panel section is now shorter and uses a tab table plus short lists.

## [4.1.0] — 2026-12-25

### Added
- Panel: the **Card trades** **Settings** card now has two **Trade rules**. **Exclude event items** (on by default) skips items with the Steam `Event` tag, such as Winter Sale 2026 cards, in both scans. **Same-game 1:1 swaps only** (Find dupes) keeps only trades where one card you give matches one card you receive from the same game; foil cards pair only with foil cards. Both choices stay in this browser. A change to a trade rule redraws the current results right away, without a new scan: items that the rules hide come back when you untick a rule.
- Panel: the result titles now show the account names. Your side reads `<your name> (you give)`. The other side reads `<other name> (you need)` in **One user** and `<other name> (you receive)` in **Find dupes**.

### Changed
- Panel: the two side-by-side result cards now share the same rows, so the title, info line, notes, filter box, and card list line up row by row. Userscript updated to `2.9.0`.
- Panel: the **Find dupes** first pass now keeps page 1 of each inventory and the full scan uses it. Steam is no longer asked for that page a second time, so each scanned inventory needs fewer requests and the scan is faster.

## [4.0.0] — 2026-12-24

### Changed
- Renamed the project from Monkey Transfer Plugin to **Monkey Business Plugin**. The repository, project file, plugin file, code name, workflows, scripts and docs now use `MonkeyBusinessPlugin`. Install `MonkeyBusinessPlugin.dll` and `MonkeyBusinessPlugin.deps.json`, and remove the old `MonkeyTransferPlugin.dll` and `MonkeyTransferPlugin.deps.json`. Saved data files stay in the same folder. Commands do not change.
- Userscript updated to `2.8.0`. This version includes the Card trades tab, the shorter help text with `?` tooltips, the persistent dupe inventory cache, the card name fix, and the swapped result columns from versions 3.6.24 to 3.6.28.

## [3.6.28] — 2026-12-24

### Changed
- Panel: in the **Card trades** results, the columns now put your inventory on the left. **Cards you give** is left and **Cards you need** is right. In **Find dupes**, **You give** is left and **You receive** is right. Userscript updated to `2.7.28`.

## [3.6.27] — 2026-12-24

### Changed
- Panel: the **Card finder** and **Dupe finder** tabs are now one **Card trades** tab. It has a shared **Settings** card with the Steam Web API key and the offer message, then separate **One user** (Card finder) and **Find dupes** (Dupe finder) scan cards. Both scans use the shared key and offer message, and each scan card keeps its own fields, limits, and results. Userscript updated to `2.7.27`.

## [3.6.26] — 2026-12-24

### Changed
- Panel: long help text in the cards is now a short line. Hover or focus a `?` mark to open a tooltip balloon with the full text. The explanations for the Card finder and Dupe finder are also in `docs/card-finder.md` and `docs/dupe-finder.md`. Userscript updated to `2.7.26`.

## [3.6.25] — 2026-12-24

### Fixed
- Panel: the **Card finder** could find no cards to receive. Steam shows the amount you own next to each card name on the badge page, for example `(x1)`, and the panel kept that text in the card name. The name then did not match the card name in the inventory. The panel now removes the amount box and reads the card title only. This also fixes missing-card matches in the **Dupe finder**. Userscript updated to `2.7.25`.

## [3.6.24] — 2026-12-24

### Changed
- Panel: the **Dupe finder** now saves each scanned inventory in the browser for 1 hour and shares that saved copy between all tabs of the panel. Later scans read saved inventories from the cache instead of Steam, skip the first-pass check for them, and ask Steam again after the saved copy is 1 hour old. The scan result shows how many inventories came from the cache. Userscript updated to `2.7.24`.

## [3.6.23] — 2026-12-24

### Changed
- Panel: the **Dupe finder** **Max friends** box now takes values from 0 to 5000, and `0` scans all of your Steam friends. Userscript updated to `2.7.23`.
- Panel: the **Dupe finder** now starts with a quick first pass. It reads one page of each inventory, drops private inventories, inventories over the item limit, and failed reads, and shows how many sources remain available. The full inventory scan then runs only on the available sources, so unavailable sources do not slow it down. Userscript updated to `2.7.23`.

## [3.6.22] — 2026-12-24

### Added
- Panel: the **Dupe finder** now has an optional **Steam friends** source and a **Max friends** box (default 100). It reads your own friends list from the Steam Web API with the same API key as the Card finder, reads each friend's public inventory, and finds the same mutual trades as for ASF bots and group members. The API key must belong to your Steam account, and your friends list must be public. Friends go into the same combined scan list, so no user is scanned twice when a user is a bot, a group member and a friend. The scan status shows how many users were already in the list and not added again. Friends have no trade token, so paste their trade link to send an offer. Userscript updated to `2.7.22`.

### Changed
- Panel: the **Dupe finder** message for an empty source pick now names all three sources. Userscript updated to `2.7.22`.

## [3.6.21] — 2026-12-24

### Changed
- Panel: the **Dupe finder** now puts ASF bots and Steam group members into one combined scan list. Each user is scanned only one time. A bot that is also a group member keeps its bot name, trade token and item count, and bots skipped by the item type or item limit are not added again as group members. The scan status shows how many users were already in the list and not added again. Userscript updated to `2.7.21`.

## [3.6.20] — 2026-12-24

### Changed
- Panel: the **Dupe finder** now reads 6 inventories at the same time instead of 4, so full scans finish in less time. Userscript updated to `2.7.20`.

## [3.6.19] — 2026-12-24

### Added
- Panel: new **Dupe finder** tab, after **Card finder**. It scans ASF STM bots from the public ASF bot list, and members of a Steam group when you give a group link or name. The panel reads each user's public inventory and looks for a trade that helps both sides: cards and foils you miss for your badges, cards the other side holds as duplicates, and duplicate backgrounds and emoticons on both sides. You need the Steam Web API key from the Card finder tab. Both inventories must be public. Load your inventory in the Whitelist tab one time first.
- Panel: the **Dupe finder** reads 4 inventories at the same time, waits and tries again when Steam asks it to slow down, keeps your own inventory and badge cards in this browser tab for 5 minutes, and remembers the game names in the browser. You can set the maximum number of ASF bots, the maximum number of group members, and an item limit per inventory. Very large inventories are skipped after the first page. The scan shows live progress and has a **Stop** button, and you can choose the item types: cards, foils, backgrounds, and emoticons.
- Panel: each **Dupe finder** match shows the items you can receive and the items you can give, with up to 256 items per side ticked for the offer. You can review the offer and send it from your account, as in the Card finder. ASF bots already have a trade token. For group members without a token, paste their trade link in the offer form.
- The userscript now asks the browser for network access to `asf.justarchi.net` for the ASF bot list. Userscript updated to `2.7.19`.

### Changed
- Panel: the Card finder and the Dupe finder now share one trade offer sender, so both tabs send offers the same way. The Card finder behavior is unchanged.

## [3.6.18] — 2026-12-24

### Changed
- Panel: the ASF IPC password box no longer clears when the panel closes. The password stays in the box and in the browser tab until the browser tab closes, so you do not need to type it again each time the panel opens. Userscript updated to `2.7.18`.

## [3.6.17] — 2026-12-24

### Changed
- Panel: when the ASF IPC password is empty on panel open, the panel now shows a normal note, "Please, enter the IPC password first.", instead of a red error. Userscript updated to `2.7.17`.

## [3.6.16] — 2026-12-24

### Changed
- Security: the panel now clears typed command text when it closes. This covers the watch message, keywords, regex pattern, IDs, alias names, alias arguments, transfer game ID, Card finder partner box, card filter and offer message. The same text is cleared after a watch or alias is created and after an alias runs.
- Security: the watch message cannot contain `--notify <steamid64>`, because the plugin reads that flag anywhere in the command. Use the Notification target list instead. Control characters are removed from the watch message, keywords, regex pattern and alias arguments. Free-text boxes have length limits and browser autofill and spellcheck are off. Userscript updated to `2.7.16`.

## [3.6.15] — 2026-12-24

### Changed
- Steam Guard tab: after the **Copy** button copies a code, the clipboard is cleared by itself when that code expires (at the next 30-second step). The clipboard is cleared only if it still holds that code. Userscript updated to `2.7.15`.

## [3.6.14] — 2026-12-24

### Changed
- Security: the ASF IPC password box and the Card finder **Steam Web API key** box are now masked password boxes. The API key is kept only in the current browser tab (session storage), not in browser storage on disk. A key saved by an older version is moved out of browser storage on first load.
- Security: the panel clears the password and API key boxes from the page when it closes and fills them again from the tab session on the next open. After a Card finder scan starts, a trade link in the box becomes the plain SteamID, so the trade token does not stay in the box. The text boxes also turn off browser autofill and spellcheck.
- Panel: settings, cached game names and the last loaded inventory are now saved with the plugin in `panel-data.json` in the ASF plugin folder and loaded on startup, in addition to the browser copy. Secrets (passwords, API keys, trade tokens) are never part of this file. New plugin commands `mktpanelload` and `mktpanelsave`. Userscript updated to `2.7.14`.

## [3.6.13] — 2026-12-24

### Changed
- Card finder: game names that are not in the browser cache are now read in groups of up to 50 with the Steam store catalog API (`IStoreBrowseService/GetItems`), so a large inventory needs far fewer Steam store requests. Games the catalog API does not list still fall back to the Steam store page and then the Steam Community page. Names are saved in the browser after each group, so an interrupted scan keeps the names it already read. Userscript updated to `2.7.13`.

## [3.6.12] — 2026-12-23

### Fixed
- Card finder: the scan now shows the card lists right after it reads the badge sets. Game names that are not in the browser cache are read after that, with progress text ("Reading game names... x of y"), and the lists redraw when the names arrive. Before, the panel stayed on "Reading badge card sets... x of x" and showed nothing when a game name lookup was slow or blocked. Userscript updated to `2.7.12`.

## [3.6.11] — 2026-12-23

### Changed
- Panel: the tab buttons now run in this order: **Whitelist**, **Transfer**, **Maxed transfer**, **Card finder**, **Message watches**, **Aliases**, **Steam Guard**. Userscript updated to `2.7.11`.

## [3.6.10] — 2026-12-23

### Changed
- Panel: the script icon in the userscript manager menu is now the same monkey head as the Monkey Business button, not the Steam logo. The browser tab favicon is no longer changed. Userscript updated to `2.7.10`.

## [3.6.9] — 2026-12-23

### Added
- Panel: the browser tab now shows the same monkey head as the Monkey Business button as its favicon. Userscript updated to `2.7.9`.

## [3.6.8] — 2026-12-23

### Fixed
- Panel: in the **Card finder** **Cards you give** list, game names now also work for games the Steam store does not list. The panel reads the game's Steam Community page when the store has no name. Store requests wait and try again when Steam is busy. Game names from badge sets are now saved in the browser too. Userscript updated to `2.7.8`.

## [3.6.7] — 2026-12-23

### Fixed
- Panel: in the **Card finder** **Cards you give** list, games now show their name for all groups, not only the games whose badge sets were read. The panel uses game names saved in this browser, and reads the other names from the Steam store. Userscript updated to `2.7.7`.

## [3.6.6] — 2026-12-23

### Added
- Panel: the **Card finder** scan now also reads the badges of the other user. It ticks the cards in your inventory that they still need, so you can trade cards across different badge sets. When their badges are private, the panel says so and you tick your cards by hand.
- Panel: the **Card finder** results now show card pictures in tiles, one group per game with a card count, in two side-by-side lists: **Cards you need** and **Cards you give**. Userscript updated to `2.7.6`.

## [3.6.5] — 2026-12-23

### Changed
- Panel: the **Card finder** scan is much faster. It now reads only the badge sets of games where the other user has a tradable card, reads 5 sets at the same time, and waits less between requests. If Steam says "slow down" or fails, the panel waits and tries that set again. Userscript updated to `2.7.5`.
- Panel: the **Card finder** matches are not limited to the same badge set. You can get cards for any of your incomplete badges and give any of your tradable cards in return.

## [3.6.4] — 2026-12-23

### Added
- Panel: the **Card finder** tab now accepts more ways to identify the other user: profile link, inventory link, trade link, SteamID64, account ID, Steam2 ID (`STEAM_0:1:12345`), Steam3 ID (`[U:1:12345]`), or a vanity ID name by itself. The scan result also shows all ID forms of that user: SteamID64, account ID, Steam3, Steam2, vanity ID, and profile link. Userscript updated to `2.7.4`.

## [3.6.3] — 2026-12-23

### Fixed
- Panel: the **Get key** button in the **Card finder** tab now finds the key in the whole Steam API key page, not only in one page block. It also says clearly when the browser is not signed in to steamcommunity.com, when the account has no key yet, and when Steam denies access. Userscript updated to `2.7.3`.

## [3.6.2] — 2026-12-23

### Added
- Panel: the **Card finder** tab now has a **Get key** button on the same row as the Steam Web API key box. It reads the Web API key of the Steam account that is signed in to this browser, fills the box, and saves the key in this browser. If the account has no key yet, the panel says how to register one. Userscript updated to `2.7.2`.

## [3.6.1] — 2026-12-23

### Added
- Panel: each row in the **Steam Guard** tab now has a **Copy** button. It copies that bot's current 2FA code. It is off while no code is shown. Userscript updated to `2.7.1`.

## [3.6.0] — 2026-12-23

### Added
- Panel: new **Steam Guard** tab. It lists every ASF bot with its Steam avatar, its live 2FA code from the ASF `2fa` command, and a 30-second progress bar. Codes refresh by themselves when the 30-second window ends. Bots without ASF 2FA show the ASF message instead of a code.
- Panel: new **Card finder** tab. Paste a Steam Web API key and another user's inventory link, SteamID64, or trade link. The tab reads your badges, finds tradable cards missing from your incomplete badges in the other inventory, and lets you tick cards from your own inventory to give in return. **Review and send offer** shows a summary, then sends a Steam trade offer from your account. Steam asks you to confirm the offer in your Steam Guard app. Userscript updated to `2.7.0`.

### Changed
- Panel: in the Aliases tab, **Alias name**, **Target command**, and **Default arguments** now share one line. **Alias to run**, **Additional arguments**, and **Run** now share one line.

## [3.4.9] — 2026-12-22

### Changed
- Panel: in the Message watches tab, the Watch ID box, **Cancel**, **Refresh**, and **Create** now share one row at the bottom of the watch form. Press Enter in the Watch ID box to cancel that watch.
- Panel: in the Aliases tab, the alias name box for removal, **Remove**, **Refresh**, and **Create** now share one row at the bottom of the alias form. Press Enter in the removal box to remove that alias. The **Run alias** button now says **Run**. Button labels in these tabs no longer include the words watch, watches, alias, or aliases. Userscript updated to `2.5.16`.

## [3.4.8] — 2026-12-22

### Added
- `monkeywatch` and `monkeywatchrepeat` now show matches on the Monkey Business button by default. Add `--notify <steamid64>` to send a Steam message to a Steam ID instead. The old form with `<notify-steamid64|panel>` before the timeout or interval still works.
- Panel: the Message watches tab now has a **Notification target** choice: Monkey Business button or Steam message to a SteamID64. Userscript updated to `2.5.15`.
- Added `scripts/release.sh` for releases. It reads the version from `MonkeyBusinessPlugin.csproj`, builds, runs the tests, commits, pushes, and creates and pushes the version tag.

## [3.4.7] — 2026-12-22

### Added
- Panel: the Maxed transfer tab now has an **Ignore event cards (sales, awards)** checkbox. It is on by default. Event cards do not stop at level 5, so the plugin does not send them unless you clear the checkbox. Userscript updated to `2.5.14`.

### Changed
- `maxedtransfer` and `mktmaxedinfo` now ignore event cards (cards with the Steam `Event` tag, such as Winter Sale and Summer Sale cards) by default. Add `--include-events` to include them. The panel summary shows how many event cards were ignored.

## [3.4.6] — 2026-12-22

### Changed
- Panel: the Maxed transfer tab now shows the maxed badge count and the number of cards ready to send for the chosen source bot, without sending a trade first. The counter pill updates when you choose a bot, open the tab, or finish a transfer. Userscript updated to `2.5.13`.
- Panel: the Maxed transfer title now has a card counter. It shows how many cards the last maxed transfer sent. The ASF status line (for example "Loaded 5 ASF bot(s).") now aligns with the tabs and cards and is hidden when empty. Userscript updated to `2.5.12`.
- Panel: the Whitelist tab now shows the inventory card first and the merged Whitelist card below it. The item count is at the right of the title line, next to the full file status. Userscript updated to `2.5.11`.

### Fixed
- `maxedtransfer`: if the Steam Web API badge request fails or returns no badges, the plugin now reads badge levels from the bot's public Steam profile badge page. Added `mktmaxedinfo <bot>`, used by the panel to show maxed badge and card counts. The badge request now also sends the SteamID.
- Panel: when the ASF IPC password field is empty, the panel now asks you to enter the password and press Load bots, instead of saying ASF rejected the password. Userscript updated to `2.5.9`.
- Panel: saving the whitelist now shows an error when the plugin refuses or cannot save `item-whitelist.json`, instead of showing "saved" for every reply. Userscript updated to `2.5.8`.
- Panel: new message-watch notifications are marked as seen while the Message watches tab is open, so the red badge does not stay on.
- Panel: a message with line breaks in the watch form is sent as one line instead of failing with a command error.

## [3.4.5] — 2026-12-21

### Fixed
- Panel: plugin commands now go to ASF without a bot name in front. ASF runs `/Api/Command` on its default bot and treated the bot name as the command, so the panel got "Unknown command" for whitelist load/save, notifications, watches, aliases, and transfers. Userscript updated to `2.5.7`.
- Panel: the "unknown command" check now also matches localized ASF replies, such as Italian `Comando sconosciuto!`.

## [3.4.4] — 2026-12-21

### Fixed
- The Publish workflow now adds the plugin zip to a draft release first and publishes the release after that, so it works with immutable releases. Tags used by deleted immutable releases cannot be used again, so this release starts at version `3.4.4`.

## [3.4.3] — 2026-12-21

### Added
- Added `mktwhitelist` and `mktwhitelistsave`. The Monkey Business panel now loads `item-whitelist.json` from the ASF plugin folder when it opens and saves whitelist changes to that file by itself. Download and Load remain as backup.

### Fixed
- Panel: the IPC password field no longer opens browser password manager menus over each other. The panel keeps the password only in the current browser tab, so reloading the page does not fail with a password error.
- Panel: settings checkboxes stay in sync when **Whitelist first** and **Whitelist last** exclude each other, the account name and picture clear when they are missing, a malformed inventory link shows an error instead of stopping, loading a whitelist file clears pending ticks, and recently seen notifications are not marked again before the first notification load.
- Panel: whitelist entries with large class IDs are saved with all digits, and notification SteamIDs no longer lose digits in the browser.
- Panel: unsupported panel-notification commands are detected once, with a message that the plugin DLL must be updated and ASF restarted. Whitelist grouping is kept while sorting. The panel opens on **Whitelist**, and notification polling no longer redirects the launcher.

### Changed
- `mkt` now confirms mobile trade approvals automatically when the source bot has a mobile authenticator, as `maxedtransfer` does. Without a mobile authenticator, the trade offers that need approval are listed in the reply.

## [3.4.2] — 2026-12-21

### Fixed
- The Monkey Business panel now reads the ASF IPC password from the current `?password=` page link when it is present, and it stops sending new requests after ASF rejects the password.
- Notification responses show clearer error details. Notification markers are now recognized when ASF adds its bot-response prefix.

### Changed
- The **Whitelist** tab is now first in the panel tab row and opens by default.

## [3.4.1] — 2026-12-21

### Added
- Added panel-targeted message-watch notifications with an unread badge on the Monkey Business button, stored in `message-watches.json`; classic SteamID notifications remain.
- The panel now loads aliases and watches through plugin commands and shows maxed-transfer surplus clearly.

### Changed
- Renamed the wishlist sorting option to **Whitelist first**, added **Whitelist last**, and used a compact two-column settings layout.
- The launcher now uses the supplied monkey icon as an icon-only button. Updated related documentation.

## [3.4.0] — 2026-12-20

### Added
- Added the Monkey Business IPC panel for transfers, maxed transfers, aliases, and message watches, with the whitelist manager retained as a tab. Rebranded the plugin UI, whitelist userscript, and launcher as Monkey Business.
- Added `userscripts/steam-whitelist.user.js`, a browser inventory manager for ASF's `item-whitelist.json`.
- Added a persistent **Wishlist first** sorting option to the userscript settings.
- Added the IPC server's Tailscale address to the userscript matches.

### Changed
- Removed the ASF whitelist management commands (`mktwladd`, `mktwlist`, `mktwlremove`, `mktwlclear`). Whitelist exclusions remain active; the plugin reads `item-whitelist.json` only, and aliases targeting removed commands are ignored.
- Documented migration to the browser userscript and added component versions to the README.

## [3.3.0] — 2026-12-12

### Added
- Added an optional Steam game ID filter to `mkt` and the `-f` shortcut for `--force`.
- Added command-specific chat help with `<command> --help` or `-h`.

### Changed
- Split the README into reference documents under `docs/` and documented plugin commands in the README.

## [3.2.1] — 2026-12-07

### Fixed
- Watch messages now send without ASF's `/me` message prefix.

### Changed
- Whitelist loading accepts documented camelCase and legacy PascalCase JSON, validates entries, and saves changes atomically.
- Help flags are recognized only immediately after the command, and the ASF alias command list is pinned to the ASF reference version.
- Added regression tests for whitelist compatibility and corruption recovery, atomic-write failure, help parsing, and the pinned command set.

## [3.2.0] — 2026-12-04

### Added
- Added Master-only Steam message watches with keyword matching, persistent timeouts, cancellation, console logging, and Steam notifications.
- Added recurring numeric watches.

### Changed
- Renamed the repository and plugin identity from UniqueItemTransferPlugin to MonkeyBusinessPlugin. Replace the old DLL when upgrading; existing whitelist and alias files remain compatible.
- Replaced `unique` with `mkt` and the `uniq` command prefix with `mkt`. Existing saved aliases are translated on load; aliases targeting removed whitelist commands are ignored.
- Improved command help headings.

## [3.1.0] — 2026-12-03

### Added
- Added Master-only `uniqaliasadd`, `uniqaliaslist`, and `uniqaliasremove` commands for persistent shortcuts to plugin and ASF built-in commands.
- Saved and invocation-time arguments are combined when an alias runs; target commands retain their normal access checks.
- Aliases persist in `command-aliases.json` next to the plugin DLL. Alias chains and targets from other plugins are not supported.

## [2.0.0] — 2026-12-03

### Breaking changes
- Updated the plugin for ASF 7. This version is not compatible with ASF 6.
- The plugin now requires .NET 11.

### Changed
- Updated the bundled ASF reference assemblies to ASF 7.0.0.11.
- Updated the plugin command and access APIs for ASF 7.

## [1.4.0] — 2026-10-23

### Added
- Added `maxedtransfer [BotA] BotB` to send non-foil trading cards from level 5 badges to another ASF bot in one trade offer.

## [1.3.0] — 2026-10-16

### Added
- Added booster-pack transfers via `boosters` and `bps` modes; booster packs are included in `all`.

### Changed
- Booster packs transfer without checking destination ownership and are not filtered by the whitelist.

## [1.2.10] — 2026-09-11

### Changed
- Restored `--force` support for `unique`; accepted syntax is `unique <bot1> <bot2> [modes] [--force]`.
- `--force` transfers all eligible source items without checking destination ownership.

## [1.2.9] — 2026-09-11

### Changed
- Removed `--force` from the `unique` command; supported syntax is now `unique <bot1> <bot2> [modes]`.
- `unique` now always transfers only items the destination bot does not already own.

## [1.2.8] — 2026-09-04

### Changed
- `unique` now sends trade offers immediately; `--dryrun`, `--confirm`, and `uniqconfirm` have been removed.
- Shortened item modes from `backgrounds` and `emoticons` to `bgs` and `ems`.
- Removed `uniqhistory` and transfer-history persistence.

## [1.2.7] — 2026-09-01

### Changed
- Simplified interactive `uniqwlist inventory` controls: `Enter` immediately adds or removes the focused item, and `Esc` exits.

## [1.2.6] — 2026-08-25

### Changed
- Expanded in-code `--help` output with full per-context sub-command descriptions for all whitelist manager commands.
- Overhauled README Whitelist Manager section: added comprehensive command reference table (console vs IPC context), step-by-step IPC inventory session workflow, and complete `[x]`/`[ ]`/`*` legend.
- Documented the standalone-repository assessment for the whitelist manager.

## [1.2.5] — 2026-08-24

### Added
- Added `uniqwlist inventory <botname> [modes]` interactive mode to scan Steam inventory entries and toggle whitelist inclusion with `Space`.

### Changed
- `uniqwlist` can now apply inventory-driven whitelist sync updates (add/remove) to `item-whitelist.json` after `Y/N` confirmation.
- Updated help text and README whitelist documentation for inventory-backed toggle/sync workflow.

## [1.2.4] — 2026-08-23

### Changed
- Refined whitelist-manager UX around `uniqwlist`, including clearer paging continuation messages and help text.
- Added checkbox-style interactive `uniqwlist` selection with `Space` to toggle entries before the existing `Y/N` removal confirmation.
- Standardized whitelist command response wording for `uniqwladd`, `uniqwlremove`, and `uniqwlclear`.
- Updated README whitelist documentation with explicit paging and quick-browse behavior.

## [1.2.3] — 2026-08-22

### Added
- `unique <bot1> <bot2>` command: transfers only items the destination bot does not already own
- `--force` mode to transfer all eligible source items regardless of destination ownership
- Item-type filters: `cards`, `backgrounds`, `emoticons` (defaults to all)
- `--dryrun` flag to preview transfer batches without sending trade offers
- Confirmation workflow: without `--confirm`, a pending transfer ID is returned and must be confirmed with `uniqconfirm <transferId>` within 5 minutes
- `uniqconfirm <transferId>` command to confirm a pending transfer
- `uniqhistory` command to view the latest completed, failed, and dry-run transfer records (capped at 100 entries, stored in `transfer-history.json`)
- Safe batching: large transfers are split into batches of 256 items per trade offer
- Whitelist support via `item-whitelist.json` — items listed there are skipped before transfer batches are built
- `uniqwladd <botname> [modes]` — scans a bot's inventory and adds all matching items to the whitelist
- `uniqwlremove <index|classid>` — removes a whitelist entry by 1-based index or ClassID
- `uniqwlist [page]` — lists current whitelist entries with index, name, RealAppID, type, and ClassID
- `uniqwlclear` — clears the entire whitelist with a confirmation step
- Corrupt-file resilience: if `transfer-history.json` or `item-whitelist.json` is invalid JSON, the plugin keeps a `.corrupt-*` backup and starts with an empty in-memory state
- All commands support `--help` to print descriptions
- Targets ASF 6.3.8.4 / .NET 10
