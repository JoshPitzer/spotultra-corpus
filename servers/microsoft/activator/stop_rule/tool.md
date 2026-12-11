Stops a running rule so it no longer evaluates or sends its action. The rule and its settings are kept; `start_rule` runs it again. To remove it, use `delete_rule`.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"stop_rule","arguments":{"stopRuleParams":{"artifactId":"<activator id>","ruleId":"<rule id>"}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Reflex'"}`: `itemId` is the Activator `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `stopRuleParams` with `artifactId` and `ruleId`.

| Parameter | Use it when | Example |
|---|---|---|
| `stopRuleParams` | Always. | `{"artifactId":"<activator id>","ruleId":"<rule id>"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Successfully stopped rule <id>` | Done; `list_rules` shows `isRunning: false`. Also returned for a rule already stopped. |
| `rule with uniqueIdentifier <id> not found` | Wrong id: `list_rules`. |
