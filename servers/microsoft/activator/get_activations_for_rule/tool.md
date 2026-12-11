Returns a rule's past activations (times its condition fired) in a time window, per Microsoft. Live it returned only `NotFound`, even for a rule that had fired: use `poll_for_new_events` with `startFrom` instead.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"get_activations_for_rule","arguments":{"getActivationsParams":{"artifactId":"<activator id>","ruleId":"<rule id>"}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Reflex'"}`: `itemId` is the Activator `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `getActivationsParams` with `artifactId` and `ruleId`.

| Parameter | Use it when | Example |
|---|---|---|
| `getActivationsParams` | Always; add `startTime`, `endTime`, `maxResults`, `objectIds` to narrow. | `{"artifactId":"<activator id>","ruleId":"<rule id>","startTime":"2026-12-01T00:00:00Z"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `activations[]`, `totalCount` | Each has `activationTime`, `objectId`, `properties`. `totalCount` counts what was returned, capped by `maxResults`. |
| `Semantic API query failed with NotFound` | Seen for an unknown `ruleId` and for a rule that had fired 4 times in the last 10 minutes. Use `poll_for_new_events` with `startFrom` for activations. |
