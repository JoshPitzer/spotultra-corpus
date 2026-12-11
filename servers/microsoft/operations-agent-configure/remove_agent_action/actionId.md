The `id` of the action to remove, from `get_agent_actions`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"remove_agent_action","arguments":{"actionId":"<action id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Errors: unknown ID: `Action '<id>' not found.`; missing: `arguments_invalid`, `must have required property 'actionId'`.
