The action's inputs: a JSON array of `{"name","description"}` objects, sent as one string.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_agent_action","arguments":{"id":"<action id>","displayName":"Restart pipeline","description":"Restarts the load pipeline.","parameters":"[{\"name\":\"region\",\"description\":\"Region to reload\"}]"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- A string, not an array: escape the inner quotes.
- Not verified live: every call failed with HTTP 500.
