Names the rule to start.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"start_rule","arguments":{"startRuleParams":{"artifactId":"<activator id>","ruleId":"<rule id>"}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

- `artifactId`: required; the same id as `context` `itemId`.
- `ruleId`: `uniqueIdentifier` from `list_rules`.
- `workspaceId`: not needed; leave it out.
- Error `Failed to start rule. The reason was: rule with uniqueIdentifier <id> not found`: no such rule.
