The operation's ID, from `query_operations` results.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"get_operation_details","arguments":{"operationId":"<operation id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Any string is accepted; a non-GUID gets the same not-found error.

Errors: unknown ID: `No operation found with ID '<id>'.`; missing: `arguments_invalid`, `must have required property 'operationId'`.
