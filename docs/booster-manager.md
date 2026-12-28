# Booster manager

The **Boosters** tab of the Monkey Business panel shows the gems and booster packs of one ASF bot and crafts booster packs. The panel keeps its help text short; this page has the full details. Gems and booster packs stay in the bot inventory.

## Read boosters

1. Open the panel on the ASF IPC `/commands` page.
2. Click **Load bots**.
3. Open the **Boosters** tab.
4. Choose a bot and click **Read boosters**.

The bot list is at the bottom of the tab. It shares one line with the **Read boosters** button and the output box. The output box is at the top of the line.

The summary shows:

- Gem balance, with tradable and untradable amounts.
- Sacks of gems in the bot inventory, with the tradable count.
- Games that can make booster packs now, with the gem price for each pack.
- Booster packs owned by the bot.

Games that are not available now show the time from Steam, when Steam gives one.

## Craft booster packs

1. Find the game in the craft list. The **Find game** box filters the list by name.
2. Set the pack count (1 to 100).
3. Click **Craft** and confirm.

A confirm box shows the total gem cost before the craft is sent. The plugin sends the craft to Steam with the gem balance of the bot. It uses tradable gems first when the bot has untradable gems too. Crafted packs go to the bot inventory. The list and summary refresh after each craft.

## Share gems from other bots

The **Allow gems from other bots** switch in the **Boosters** tab is off by default. Turn it on for one bot to let its booster crafts use gems from other bots. It applies to manual **Craft** and to auto-craft.

- The plugin checks the bot's own gems first. It uses its own gems when they are enough.
- When the bot lacks gems for one pack, the plugin sends only the missing amount for that one pack.
- It uses another online bot with tradable gems. It picks the bot with the most tradable gems first. It uses loose gems first and whole sacks only for 1000-gem parts, same as gem transfer. Untradable gems and partial sacks are not used.
- If no other bot can send the exact missing amount, nothing is sent. The output shows the reason.
- After the trade offer is sent, the craft runs when the gems arrive. For manual **Craft**, click **Craft** again after the trade is accepted. Auto-craft tries at the next 5-minute check.
- While a share is pending, the plugin does not send another share for that bot. A pending share expires after 1 hour.
- If the switch is turned off, a pending share is cleared.

The command `mktboostershare <bot> <on|off>` sets the same switch.

## Craft booster packs automatically

1. Click **Read boosters** for a bot.
2. Click **Auto** on a game in the craft list. The game goes to the auto-craft queue.
3. Tick **Keep crafting for this bot** and confirm.

While the queue is on, the plugin checks it every 5 minutes. For each selected game, in queue order, it crafts one pack when the bot has enough gems. If the bot has untradable gems and not enough tradable gems, it uses untradable gems. If gems are not enough, the game stays in the queue and the panel shows how many gems are needed.

- The queue runs while ASF is on. The plugin checks the queue every 5 minutes, and the first check runs 5 minutes after ASF loads.
- Click **Auto** on a game in the craft list to add it. The button reads **In auto** when the game is in the queue.
- Tick **Keep crafting for this bot** to turn the queue on, or untick it to pause all selected games for this bot. Saving the queue does not pause it.
- The queue and the last result for each game stay in `booster-auto.json` in the ASF plugin folder.

- The queue and the last result for each game stay in `booster-auto.json` in the ASF plugin folder.
- **Remove** takes a game out of the queue. Saving the queue does not work as a pause; untick the box to pause all selected games for the bot.
- The check runs while ASF is on. An offline bot is skipped and shows a status message.
- Steam lets one account craft booster packs for each game only once every 24 hours. After a craft, the plugin saves the end of the 24-hour cooldown for that game and bot in `booster-auto.json`.
- While a game is in cooldown, the auto-craft check skips it. The panel shows **Available again** and the local time when the game can make a pack again.
- The plugin also saves the end time that Steam shows for a game that is not available now. The same skip and **Available again** text apply.
- When a manual **Craft** on the same bot and game succeeds, it sets the same cooldown.
- When Steam refuses a craft, the panel shows the reason from Steam, and the next check tries again.
- The panel shows the last result after each check. Click **Read boosters** again to see a new result.

## Commands

| Command | Description |
|---|---|
| `mktboosterinfo <bot>` | Return gem balance, owned booster packs and craftable booster packs for the panel. |
| `mktbooster <bot> <appID> [count]` | Craft booster packs with gems for one game. `count` defaults to 1 and can be at most 100. |
| `mktboostergems <bot> <pack\|unpack>` | Pack gems into sacks of 1000 gems, or unpack sacks of gems into gems. |
| `mktboosterauto <bot> <on\|off>` | Turn automatic booster crafting on or off for one bot. |
| `mktboosterautoadd <bot> <appID>` | Add a game to the automatic booster craft queue. |
| `mktboosterautoremove <bot> <appID>` | Remove a game from the automatic booster craft queue. |
| `mktboostershare <bot> <on\|off>` | Turn gem sharing for booster crafting on or off for one bot. Off by default. |

All commands need **Master** access. The panel uses these commands.

## Notes

- Steam lets one account craft booster packs for each game only once every 24 hours. A craft can fail during that cooldown; the panel shows the reason from Steam.
- Packing is not needed to move gems between bots. Use the **Transfer** tab with **Gems** ticked, or `mkt <bot1> <bot2> gems:<amount>`. A gem stack can be split between the sender and the receiver.
- These commands use `mkt` names, so they do not clash with the BoosterManager plugin.
