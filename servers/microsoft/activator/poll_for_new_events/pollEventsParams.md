Names the rule and where to read from: a saved cursor, or a start for the first poll.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"poll_for_new_events","arguments":{"pollEventsParams":{"workspaceId":"<workspace id>","artifactId":"<activator id>","ruleId":"<rule id>","cursor":null}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
{"mode":"call","server_id":"microsoft/activator","tool":"poll_for_new_events","arguments":{"pollEventsParams":{"workspaceId":"<workspace id>","artifactId":"<activator id>","ruleId":"<rule id>","cursor":null,"startFrom":"2026-12-10T00:00:00Z"}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
{"mode":"call","server_id":"microsoft/activator","tool":"poll_for_new_events","arguments":{"pollEventsParams":{"workspaceId":"<workspace id>","artifactId":"<activator id>","ruleId":"<rule id>","cursor":"<cursor>","maxEvents":100}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

- `workspaceId`, `artifactId`, `ruleId`, `cursor`: all required. `artifactId` is the `context` `itemId`; `workspaceId` must be present but its value is not checked.
- `cursor`: `null` starts at now with nothing returned; afterwards send the exact `cursor` of the last successful reply. Never reset a saved cursor.
- `startFrom`: only with `cursor: null`, to read from an earlier time: UTC ending in `Z` or `+00:00`, not in the future, within the retention window (28 days per Microsoft). Record it before `create_rule` to miss nothing.
- `maxEvents`: page size, 1–2147483646, default 1000.
- No other members are allowed.
- Errors (`-32602 InvalidParams`, `data` names the field):
  - `startFrom` "startFrom is only valid with a null cursor."
  - `startFrom` "Expected a UTC timestamp ending in Z or +00:00, not in the future."
  - `cursor` "Malformed cursor."
  - `ruleId` (no reason): no such rule.
  - `{"maxEvents":"1..2147483646"}`.
- Error `-32026 HistoryExpired` `startFrom` "Requested position is outside retention; explicit recovery is required."
- Gateway error `arguments_invalid` "must have required property 'cursor'": send `"cursor":null`.
