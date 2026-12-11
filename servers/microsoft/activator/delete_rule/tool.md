Permanently deletes one rule of the Activator item in `context`. A running rule is deleted without stopping it first. Only the rule goes: its KQL source stays in the Activator item and keeps running on its schedule (seen in the item definition via `microsoft/fabric-core` `get_item_definition`). To keep the rule but stop it firing, use `stop_rule`.

Deletion cannot be undone: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"delete_rule","arguments":{"deleteRuleParams":{"artifactId":"<activator id>","ruleId":"<rule id>"}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Reflex'"}`: `itemId` is the Activator `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `deleteRuleParams` with `artifactId` and `ruleId`.

| Parameter | Use it when | Example |
|---|---|---|
| `deleteRuleParams` | Always. | `{"artifactId":"<activator id>","ruleId":"<rule id>"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Successfully deleted rule <id>` | Done. |
| `rule with uniqueIdentifier <id> not found` | Wrong or already deleted id: `list_rules`. |
