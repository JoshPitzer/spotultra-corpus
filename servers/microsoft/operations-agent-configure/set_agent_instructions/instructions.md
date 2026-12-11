The agent's whole instructions text. It replaces the current text.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"set_agent_instructions","arguments":{"instructions":"Watch table Sales by Region. Flag a Region whose Amount drops below 60."},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"set_agent_instructions","arguments":{"instructions":""},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- `""` clears them: `get_agent_summary` then shows `(not configured)`.
- Setting instructions alone does not change the agent state (it stays `Unconfigured`).

Errors (`arguments_invalid`): missing: `must have required property 'instructions'`; not a string: `must be string`.
