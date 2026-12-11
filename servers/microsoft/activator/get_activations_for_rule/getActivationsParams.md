Names the rule and narrows which activations to return.

```json
{"mode":"call","server_id":"microsoft/activator","tool":"get_activations_for_rule","arguments":{"getActivationsParams":{"artifactId":"<activator id>","ruleId":"<rule id>"}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
{"mode":"call","server_id":"microsoft/activator","tool":"get_activations_for_rule","arguments":{"getActivationsParams":{"artifactId":"<activator id>","ruleId":"<rule id>","startTime":"2026-12-01T00:00:00Z","endTime":"2026-12-02T00:00:00Z","maxResults":50,"objectIds":["East"]}},"context":{"workspaceId":"<workspace id>","itemId":"<activator id>"}}
```

- `artifactId`: required; the same id as `context` `itemId`.
- `ruleId`: from `list_rules`.
- `startTime`, `endTime`: ISO 8601; default the last 24 hours.
- `maxResults`: 1–2000, default 100.
- `objectIds`: only activations for these object ids (the `objectId` of an activation).
- `workspaceId`: not needed.
- Error `Failed to get activations for rule '<id>': Semantic API query failed with NotFound:` comes both for an unknown `ruleId` and for a real rule with no activations yet.
