# Find dupes (Dupe finder)

The **Find dupes** scan in the scan box of the **Card trades** tab scans ASF STM bots and, if you want, members of a Steam group and your own Steam friends. To run it, leave the scan box empty and click **Scan**. Progress messages show on their own line below the scan row. The **Stop** button shows during the scan. The panel reads each user's public inventory and looks for a trade that helps both sides: cards and foils you miss for your badges, cards they hold as duplicates, and duplicate backgrounds and emoticons on both sides.

## Before you scan

- It uses the shared Steam Web API key, offer message, and trade rules in the **Settings** card. The **Find dupes** sources, limits, and item types are also in the **Settings** card. **Exclude event items** (on by default) skips items with the Steam `Event` tag, such as Winter Sale 2026 cards. **Same-game 1:1 swaps only** keeps only trades where one card you give matches one card you receive from the same game; foil cards pair only with foil cards. When you change a trade rule after a scan, the panel redraws the current results right away, without a new scan.
- Both inventories must be public.
- Load your inventory in the **Whitelist** tab one time first, so the panel knows your Steam account.
- Tick at least one source and one item type. ASF bots, group members, and friends go into one combined list, so no user is scanned twice.
- The fast scan needs the plugin DLL with the `mbinvread`, `mbinvauto`, and `mbprofiles` commands (plugin 4.2.19 or newer). Restart ASF after a plugin update. With an older plugin or no logged-on ASF bot, the panel uses the browser read instead.

## Sources and limits

These options are in the **Settings** card. Click **Settings** in the top bar to open it.
- **ASF STM bots:** fills from the public ASF bot list. You can set the maximum number of bots.
- **Steam group members:** paste a Steam group link, group name, or group ID, then set the maximum number of members. A Steam group adds one inventory read per member, and group members rarely show a trade link, so they often cannot receive an offer from a non-friend.
- **Steam friends:** reads your own friends list with the same API key. The key must belong to your account, and your friends list must be public. **Max friends** takes values from 0 to 5000; `0` scans all of your Steam friends.
- **Skip users with more than (items):** drops inventories over this item limit. Very large bots can have a trade hold.
- **Keep saved inventories fresh in the background:** on by default. While ASF runs with a logged-on bot, the plugin reads old saved inventories again, about one every 4 seconds, so the next scan finds them fresh. Untick the box to stop that traffic. The setting is saved in `inventory-cache/background-refresh.txt` in the ASF plugin folder.

## How a scan works

1. **Profile skim.** The panel checks each user's profile before any inventory read. It skips private or friends-only profiles, trade-banned accounts, limited accounts, community-banned accounts, and economy-banned (trade probation) accounts. VAC bans do not block card trades, so the panel does not skip them. Profile results are kept for 30 minutes.
2. **Inventory read through ASF.** One connected ASF bot reads each public inventory with its Steam login, one inventory at a time. Your own bots use the direct bot read. The plugin returns only matchable items: cards, foil cards, backgrounds, and emoticons. Steam "slow down" replies are handled by ASF.
3. **Saved on disk in the plugin folder.** Each result is saved in `inventory-cache/<steamid>.json` next to the plugin DLL. All browsers and tabs share it. A scan reuses a saved copy younger than 1 hour and reads Steam again only for older or missing entries. The final line shows how many came from the cache.
4. **Real skip reasons.** The final line lists each skip reason with a count: profile private, banned, trade banned, limited account, private inventory, over item limit, without matchable items, rate limited by Steam, Steam busy, timed out, no answer, and failed. The status line shows the last real error text. The last error also shows at the end of the final line.
5. **Browser fallback.** With an older plugin or no logged-on ASF bot, the panel uses the old browser read: one page first, then the rest 6 at a time. That read is limited by Steam for each IP, so it can fail with many rate limited or failed entries.

- Your own inventory and badge cards are kept in this browser tab for 5 minutes.
- Badge card set pages are kept in this browser tab for 30 minutes, so a new scan skips the sets it already read.
- The browser fallback still saves inventories in this browser for 1 hour.

## Offers

Results show the items you can give on the left and receive on the right, with up to 256 items ticked per side. The titles show the account names: your name with `(you give)` on the left and the other account name with `(you receive)` on the right. The same scan box section holds the **Review and send offer** form for **Find dupes**. You review and send the offer from your account. Bots already have a trade token. For group members and friends without a token, paste their trade link in the offer form.
