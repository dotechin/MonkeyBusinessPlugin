# Main commands

Run any plugin command with `--help` or `-h` immediately after its name to see its usage and a compact command overview.

## `mkt <bot1> <bot2> [gameID] [modes] [--force|-f] [gems:<amount>]`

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
mkt MAIN DEPOSIT gems:1200
mkt MAIN DEPOSIT cards gems:1200
```

Behavior:

- No mode list means `all` (cards, backgrounds, emoticons, and booster packs)
- A game ID (for example, `730` for Counter-Strike 2) filters items to that game; it can appear before or after the mode list
- `bgs` filters profile backgrounds, `ems` filters emoticons, and `boosters`/`bps` filters booster packs
- Trade offers are sent immediately; if `<bot1>` has a mobile authenticator, mobile trade approvals are confirmed automatically. Otherwise, approve them in Steam Guard when ASF reports mobile approval is required.
- `--force` or `-f` transfers all eligible source items (still honoring game ID, mode filters, and whitelist), without checking whether the destination already owns matching items
- Booster packs are transferred without destination ownership checks, including when selected with `all` or another mode; booster packs are not filtered by the whitelist
- `gems:<amount>` sends exactly that many tradable gems, for example `gems:1200`. Gem stacks can be split: the sender keeps the rest of a stack. Whole sacks of gems are used only for full 1000-gem parts. The game ID, `--force` and the whitelist do not apply to gems. If the source bot cannot make the exact amount from tradable loose gems and whole sacks, the transfer is not sent

## Transfer tab

The **Transfer** tab sends unique items between two bots. Choose the source bot, the destination bot, an optional game ID, and the item types. Tick **Gems** and enter an amount to send exactly that many gems. Tick **Force** to skip the ownership check. Click **Review transfer** to see the summary before the panel sends any trade offer. Offers hold at most 256 items each.

See [Maxed transfer](maxedtransfer.md) for the `maxedtransfer` command.
