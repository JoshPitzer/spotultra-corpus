Lower time bound, ISO 8601. Omit for none.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"startTime":"2026-12-01T00:00:00Z"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"startTime":"2026-12-01T00:00:00Z","endTime":"2026-12-10T23:59:59Z"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- An invalid value (`"yesterday"`) is not rejected: the reply is just empty.
