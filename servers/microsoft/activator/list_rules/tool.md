Lists the rules of the Activator item in `context`, with each rule's id and whether it is running. Use it to find a `ruleId` for the other tools.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"list_rules","arguments":{"listRulesParams":{"artifactId":"<activator id>"}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Reflex'"}`: `itemId` is the Activator `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `listRulesParams` with `artifactId`.

| Parameter | Use it when | Example |
|---|---|---|
| `listRulesParams` | Always. | `{"artifactId":"<activator id>"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `rules[]` | `uniqueIdentifier` is the `ruleId`; `isRunning` says whether it can fire. |
| `rules: []` | The item has no rules. |
| `description: null` | Normal: the service does not return the description given to `create_rule`. |
| `An error occurred invoking 'list_rules'.` | `artifactId` is missing or is not the `context` `itemId`. |
