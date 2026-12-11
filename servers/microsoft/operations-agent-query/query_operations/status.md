Keeps operations with this status: `Success`, `Failure`, `Noop`, `Canceled` or `InProgress`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"status":"Failure"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"status":"InProgress","countOnly":"true"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Another value (`"Bogus"`) is not rejected: the reply is just empty.
