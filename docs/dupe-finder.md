# Find dupes (Dupe finder)

The **Find dupes** scan in the scan box of the **Card trades** tab scans ASF STM bots and, if you want, members of a Steam group and your own Steam friends. To run it, leave the scan box empty and click **Scan**. Progress messages show on their own line below the scan row. The **Stop** button shows during the scan. The panel reads each user's public inventory and looks for a trade that helps both sides: cards and foils you miss for your badges, cards they hold as duplicates, and duplicate backgrounds and emoticons on both sides.

## Before you scan

- It uses the shared Steam Web API key, offer message, and trade rules in the **Settings** card. The **Find dupes** sources, limits, and item types are also in the **Settings** card. **Exclude event items** (on by default) skips items with the Steam `Event` tag, such as Winter Sale 2026 cards. **Same-game 1:1 swaps only** keeps only trades where one card you give matches one card you receive from the same game; foil cards pair only with foil cards. When you change a trade rule after a scan, the panel redraws the current results right away, without a new scan.
- Both inventories must be public.
- Load your inventory in the **Whitelist** tab one time first, so the panel knows your Steam account.
- Tick at least one source and one item type. ASF bots, group members, and friends go into one combined list, so no user is scanned twice.

## Sources and limits

These options are in the **Settings** card. Click **Settings** in the top bar to open it.
- **ASF STM bots:** fills from the public ASF bot list. You can set the maximum number of bots.
- **Steam group members:** paste a Steam group link, group name, or group ID, then set the maximum number of members. A Steam group adds one inventory read per member, and group members rarely show a trade link, so they often cannot receive an offer from a non-friend.
- **Steam friends:** reads your own friends list with the same API key. The key must belong to your account, and your friends list must be public. **Max friends** takes values from 0 to 5000; `0` scans all of your Steam friends.
- **Skip users with more than (items):** drops inventories over this item limit. Very large bots can have a trade hold.

## How a scan works

- A first pass reads one page of each inventory and drops private inventories, inventories over the item limit, and failed reads. The full scan reuses that first page, so Steam is not asked for it again.
- The panel then reads the remaining inventories 6 at a time, waits and tries again when Steam asks it to slow down, and skips users with private inventories or very large inventories.
- Your own inventory and badge cards are kept in this browser tab for 5 minutes.
- Each scanned user's inventory is saved in this browser for 1 hour. All tabs of this panel share the saved copy, so the next scan reads those inventories from the cache and asks Steam again only when the saved copy is older than 1 hour.

## Offers

Results show the items you can give on the left and receive on the right, with up to 256 items ticked per side. The titles show the account names: your name with `(you give)` on the left and the other account name with `(you receive)` on the right. The same scan box section holds the **Review and send offer** form for **Find dupes**. You review and send the offer from your account. Bots already have a trade token. For group members and friends without a token, paste their trade link in the offer form.
