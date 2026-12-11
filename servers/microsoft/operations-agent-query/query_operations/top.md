Most results to return, as a string: default 20, max 100.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"top":"50"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- A number is refused: `arguments_invalid`, `must be string`.
- `"500"` and `"abc"` were not rejected.
