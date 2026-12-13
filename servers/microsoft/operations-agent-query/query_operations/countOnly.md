`"true"`: return only `totalMatching` and `maxLimitReached`, no `results`.

```json
{"server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"countOnly":"true"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
{"server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"status":"Failure","countOnly":"true"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- A boolean is refused: `arguments_invalid`, `must be string`. Use `"true"`.
