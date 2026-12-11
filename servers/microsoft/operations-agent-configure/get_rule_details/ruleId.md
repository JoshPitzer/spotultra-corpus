The rule's ID. Per Microsoft, from `get_playbook_rules` (no rules existed to confirm the field).

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_rule_details","arguments":{"ruleId":"<rule id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Errors: unknown ID: `upstream_protocol_error` -32000 `Internal error invoking tool 'get_rule_details'.`; missing: `arguments_invalid`, `must have required property 'ruleId'`.
