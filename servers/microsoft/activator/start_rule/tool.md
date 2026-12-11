Starts a stopped rule: it then runs its query on schedule and sends its email or Teams action whenever the condition is met. A new rule is already running after `create_rule`; use this only after `stop_rule`.

Starting sends real messages to the rule's recipients: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"start_rule","arguments":{"startRuleParams":{"artifactId":"<activator id>","ruleId":"<rule id>"}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Reflex'"}`: `itemId` is the Activator `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `startRuleParams` with `artifactId` and `ruleId`.

| Parameter | Use it when | Example |
|---|---|---|
| `startRuleParams` | Always. | `{"artifactId":"<activator id>","ruleId":"<rule id>"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Successfully started rule <id>` | Running; `list_rules` shows `isRunning: true`. Also returned for a rule already running. |
| `rule with uniqueIdentifier <id> not found` | Wrong id: `list_rules`. |
