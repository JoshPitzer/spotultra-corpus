The action's ID. Per Microsoft, an existing ID updates that action.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_agent_action","arguments":{"id":"<action id>","displayName":"Restart pipeline","description":"Restarts the load pipeline.","parameters":"[{\"name\":\"region\",\"description\":\"Region to reload\"}]"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Not verified live: every call failed with HTTP 500.
