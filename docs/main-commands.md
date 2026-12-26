# Main commands

Run any plugin command with `--help` or `-h` immediately after its name to see its usage and a compact command overview.

## `mkt <bot1> <bot2> [gameID] [modes] [--force|-f]`

Immediately sends trade offers for unique items from `<bot1>` to `<bot2>`, ready for Steam Guard mobile approval when required.
Both bots must be connected and logged on; only tradable items are considered.

Examples:

```text
mkt MAIN DEPOSIT
mkt MAIN DEPOSIT cards,bgs
mkt MAIN DEPOSIT ems
mkt MAIN DEPOSIT 730 ems
mkt MAIN DEPOSIT boosters
mkt MAIN DEPOSIT bps
mkt MAIN DEPOSIT --force
mkt MAIN DEPOSIT 730 ems -f
```

Behavior:

- No mode list means `all` (cards, backgrounds, emoticons, and booster packs)
- A game ID (for example, `730` for Counter-Strike 2) filters items to that game; it can appear before or after the mode list
- `bgs` filters profile backgrounds, `ems` filters emoticons, and `boosters`/`bps` filters booster packs
- Trade offers are sent immediately; if `<bot1>` has a mobile authenticator, mobile trade approvals are confirmed automatically. Otherwise, approve them in Steam Guard when ASF reports mobile approval is required.
- `--force` or `-f` transfers all eligible source items (still honoring game ID, mode filters, and whitelist), without checking whether the destination already owns matching items
- Booster packs are transferred without destination ownership checks, including when selected with `all` or another mode; booster packs are not filtered by the whitelist

## Transfer tab

The **Transfer** tab sends unique items between two bots. Choose the source bot, the destination bot, an optional game ID, and the item types. Tick **Force** to skip the ownership check. Click **Review transfer** to see the summary before the panel sends any trade offer. Offers hold at most 256 items each.

See [Maxed transfer](maxedtransfer.md) for the `maxedtransfer` command.
