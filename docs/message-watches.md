# Steam message watches

## Message watches tab

Use the **Message watches** tab to create a keyword or recurring numeric watch, list active watches, and cancel one by watch ID. Choose **Monkey Business button** to show matching replies on the button while the ASF IPC page is open. Choose **Steam message** and a SteamID64 to send matches to that account instead. The tab lists recent notifications. Recent notifications and active watches are kept in `message-watches.json` next to the plugin DLL.

The full reply window and pattern rules are below. The tab uses the same limits as the commands: timeout from 1 to 525600 minutes, comma-separated keywords, and a pattern with a named `(?<count>...)` group for recurring numeric watches.

These commands require **Master** access:

```text
monkeywatch <bot> <recipient-steamid64> <minutes> <keyword,keyword> <message...> [--notify <steamid64>]
monkeywatchrepeat <bot> <recipient-steamid64> <interval-minutes> <timeout-minutes> <pattern> <gt|gte|eq|ne|lt|lte> <number> <message...> [--notify <steamid64>]
monkeywatchlist
monkeywatchcancel <watch-id>
monkeywatchnotifications
```

For example, `monkeywatch MAIN 76561198000000001 60 yes,accepted Hello, are you available?` sends the message from `MAIN` to the first Steam ID and watches that user's private replies for 60 minutes. The first reply containing any keyword (case-insensitive substring match) is logged and shown on the Monkey Business button while its ASF IPC page is open. Add `--notify 76561198000000002` somewhere after the recipient to send a Steam message to that Steam ID instead. `--notify` is removed from the arguments before the message is sent, so the message text is not changed. The older form that puts `panel` or a notification Steam ID right after the recipient, for example `monkeywatch MAIN 76561198000000001 76561198000000002 60 yes,accepted Hello, are you available?`, still works. Do not use an old-form target and `--notify` in the same command. `monkeywatchnotifications` returns recent panel notifications; the panel polls it automatically. List active watches to find the ID needed to cancel one. Specify a timeout from 1 to 525600 minutes and comma-separated single-token keywords.

Messages sent by watches are plain chat messages: ASF's `SteamMessagePrefix` (`/me ` by default) is not added, so other bots receive the command exactly as written. Messages are limited to 1900 bytes and are not split.

Watches and up to 50 recent panel notifications are stored together in `message-watches.json` next to the plugin DLL. Existing array-format watch files continue to load and are upgraded to the combined format when written. One-time watches survive restarts until matched, cancelled, or expired. Only one active watch per bot and recipient is allowed. Messages received while ASF is offline cannot be guaranteed; group messages and outgoing echoes do not trigger watches. Older messages are ignored when Steam supplies a timestamp. Steam's friendship, account and messaging restrictions apply. A failed Steam notification is logged, but is not retried; panel notifications are persisted for the panel to retrieve. A one-time watch ends on the first match. A partially sent message can still reach the recipient if Steam fails during sending. If ASF stops during sending, the persisted watch may remain even if the message was not delivered. Protect the watch file and ASF logs, as they contain Steam IDs, keywords and potentially message content.

## Recurring numeric watches

`monkeywatchrepeat` sends the message immediately and repeats it at the specified interval until cancelled. For example:

```text
monkeywatchrepeat MAIN 76561198000000001 60 5 (?<count>[0-9][0-9,]*)\s+you\sdon't\sown\. gt 0 !checkemoticons
```

Replace the first Steam ID with the other bot's ID. Every 60 minutes, `MAIN` sends `!checkemoticons` and waits up to 5 minutes for a reply containing a number followed by `you don't own.`. If that number is greater than zero, the match is shown on the Monkey Business button. Add `--notify 76561198000000002` to send the match as a Steam message to your own Steam ID instead. The older form with `panel` or a notification Steam ID before the interval, for example `monkeywatchrepeat MAIN 76561198000000001 76561198000000002 60 5 ...`, still works. This selects the missing-item count, not the total inventory count. It does not purchase or transfer items.

The pattern is a case-insensitive .NET regular expression in a single argument; use `\s` instead of literal spaces. It must include a named `(?<count>...)` capture containing the number to compare. Captured numbers use invariant formatting (for example `1234`, `1,234`, or `12.5`). The operators are `gt` (greater than), `gte`, `eq`, `ne`, `lt`, and `lte`; the threshold uses a decimal point and no thousands separator.

Intervals and timeouts are in minutes, from 1 to 525600; the timeout cannot exceed the interval. Each check evaluates the first reply matching the pattern, even if its number does not meet the comparison. Unrelated replies do not end the check. Schedules survive restarts and are listed and cancelled with `monkeywatchlist` and `monkeywatchcancel`. The scheduler runs approximately every 15 seconds; it does not replay checks missed while ASF was offline. A pending check survives a restart until its timeout. Failed sends and timeouts are logged, and the next check runs at the next interval; if the sending bot is offline, the check is retried in one minute instead. Notifications are not retried.

Only one one-time or recurring watch is allowed per sending bot and recipient. Cancelling removes the watch but cannot recall a message whose send is already in progress; wait for that send to finish before creating another watch for the same bot and recipient. Steam messages have no request identifier: a matching reply from the same recipient during the reply window can satisfy the check even if it was not caused by the command. Delayed or split replies may therefore be missed or attributed to a later check. Choose a distinctive pattern and suitable timeout.
