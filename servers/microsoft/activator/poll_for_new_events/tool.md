Reads a rule's new activations page by page with a cursor, so an agent can follow a rule as it fires. For activations in a past time window, use `get_activations_for_rule`.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"poll_for_new_events","arguments":{"pollEventsParams":{"workspaceId":"<workspace id>","artifactId":"<activator id>","ruleId":"<rule id>","cursor":null}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Reflex'"}`: `itemId` is the Activator `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `pollEventsParams` with `workspaceId`, `artifactId`, `ruleId` and `cursor` (may be `null`).

| Parameter | Use it when | Example |
|---|---|---|
| `pollEventsParams` | Always; `cursor: null` on the first poll, then the last reply's `cursor`. | `{"workspaceId":"<workspace id>","artifactId":"<activator id>","ruleId":"<rule id>","cursor":"<cursor>"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `events[]` with `___type: "Rule Activation"`, `___time`, `System.RuleName`, `System.ActionType`, the action's fields (e.g. `System.Action.Email.To`, `.Subject`, `.Message`) | One per activation. Save `cursor`. |
| `events[]`, `cursor`, `hasMore: false` | Save `cursor`, even when `events` is empty. Poll again after `nextPollMs` (5000) with that `cursor`. |
| `hasMore: true` | Poll again at once with the new `cursor`. |
| `-32602 InvalidParams` | Fix the field named in `data` (see the parameter details). The cursor did not move. |
| `-32026 HistoryExpired` | `startFrom` is older than the retention window: use a later time or `null` without `startFrom`. |
| `An error occurred invoking 'poll_for_new_events'.` | `artifactId` is not the `context` `itemId`. |
