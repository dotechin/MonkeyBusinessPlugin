# Card trades

The **Card trades** tab is one card. It has a **Settings** section and one scan box with a **Scan** button on the same line. Scan status and progress messages show on their own line below the scan row. A filled box scans that one user. An empty box runs **Find dupes** with the sources and item types in **Settings**. Both scans use the same Steam Web API key, offer message, and trade rules in **Settings**.

The **Settings** section is hidden at the top of the tab. Click **Settings** in the top bar to open it, and click **Done** to close it. **Done** also saves the values in this card: the offer message, scan sources, group link, limits, and item types stay in this browser. The API key stays in this browser tab. The same button opens the **Whitelist** settings card when you are on the **Whitelist** tab.

## Settings

- **Steam Web API key:** a free key can be made at steamcommunity.com/dev/apikey. The **Get key** button reads the key of the account that is signed in to this browser. The key stays only in this browser tab. It is not saved to disk.
- **Offer message:** the message added to trade offers from both scan cards.
- **Exclude event items:** on by default. Both scans skip items with the Steam `Event` tag, such as Winter Sale 2026 cards. Untick it to include event items.
- **Same-game 1:1 swaps only:** for **Find dupes** only. Keeps only trades where one card you give matches one card you receive from the same game. Foil cards pair only with foil cards. Other cards are hidden from the results.
- **Keep saved inventories fresh in the background:** for **Find dupes** only, on by default. While ASF runs with a logged-on bot, the plugin reads old saved inventories again so the next scan is fast. See [Dupe finder](dupe-finder.md).

When you change a trade rule after a scan, the panel redraws the current results right away. It does not need a new scan.

## Scan one user

The scan box finds tradable trading cards that complete your Steam badges in another user's inventory. Then it builds a trade offer that you review and send from your own account. To run it, paste a profile link or trade link in the box, then click **Scan**. Leave the box empty to run **Find dupes** instead (see [Dupe finder](dupe-finder.md)).

Input can be a profile link, an inventory link, a trade link, a SteamID64, an account ID, a Steam2 or Steam3 ID, or a vanity ID. The panel shows all ID forms of that user.

The scan reads the other public inventory and the cards missing from your badges. It checks only badge sets where the other user has a tradable card. It also reads the other user's badges and ticks the cards they need from your inventory.

When the plugin has the `mbinvread` command (plugin 4.2.19 or newer) and an ASF bot is logged on, the scan reads both inventories through that bot instead of the browser. The plugin keeps a saved copy in `inventory-cache` for 1 hour, so a new scan of the same user does not read the inventory again. The browser read stays as a fallback for an older plugin or no logged-on bot. Badge card set pages are kept in this browser tab for 30 minutes, so a new scan skips the sets it already read.

Before you scan:

- Both inventories must be public in Steam privacy settings.
- Load your inventory in the **Whitelist** tab one time first, so the panel knows your Steam account.
- A trade link is needed for users who are not your Steam friends. You can paste a profile link, an inventory link, a trade link, a SteamID64, an account ID, a Steam2 or Steam3 ID, or a vanity ID.

**Cards you give:** tick tradable cards from your inventory to offer in return. The scan ticks the cards the other user needs. You can also send the offer with nothing in return.

**Results:** result tiles show card pictures, grouped per game, in two lists. The left title shows your account name with `(you give)`. The right title shows the other account name with `(you need)`. Both cards line up row by row. Game names come from your badge sets, from game names saved in this browser, and for other games from the Steam store catalog, the Steam store page, or the game's Steam Community page. Game names are saved in this browser after each request, so later scans do not ask Steam again for them.
