# Maxed transfer

## `maxedtransfer BotA BotB [--include-events]` or `maxedtransfer BotB [--include-events]`

Sends spare trading cards from badges that are already maxed (level 5) from `BotA` to `BotB` in a single trade offer. If `BotA` is omitted, the bot that received the command is used.

Event cards from Steam sales, Steam Awards, and other special events are ignored by default. Those badges do not stop at level 5, so their cards are not spare when the badge reaches level 5. Add `--include-events` to send them too.

Examples:

```text
maxedtransfer DEPOSIT
maxedtransfer MAIN DEPOSIT
maxedtransfer MAIN DEPOSIT --include-events
```

Behavior:

- Requires **Master** access
- Only non-foil trading cards are considered; **foil cards are always skipped**
- Only cards whose non-foil badge is at **level 5** are sent; cards from sets that are not maxed stay in the inventory
- Event cards (cards with the Steam `Event` tag, such as Winter Sale and Summer Sale cards) are ignored unless `--include-events` is given
- Badge levels are read from Steam for `BotA`; the Steam profile of `BotA` should be public, because Steam can hide badge levels on private or friends-only profiles. If the Steam Web API does not return badges, the plugin reads them from the public profile badge page
- The Monkey Business panel shows the maxed badge count and the ready card count for the chosen source bot before any trade, by using `mktmaxedinfo BotA`. The **Ignore event cards (sales, awards)** checkbox is on by default; clear it to include event cards
- **Botnet only:** both `BotA` and `BotB` must be bots registered in your ASF instance, must be different, and must be connected; arbitrary SteamIDs and external accounts are rejected
- All matching cards are sent in one trade offer (up to 256 cards); if more match, the response reports the surplus count and you can run the command again to send the rest
- If the offer needs mobile confirmation and `BotA` has a MobileAuthenticator, it is confirmed automatically; otherwise approve it manually
- If there are no matching cards, a message is returned and nothing is sent
- Steam rate limits and trade holds apply; failures are reported in the response and nothing is retried automatically
