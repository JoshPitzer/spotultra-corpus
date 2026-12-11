Returns the agent's instructions as plain text. Read-only.

For instructions, sources, actions, rules and state in one reply use `operations-agent-query` `get_agent_summary`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_agent_instructions","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

Parameters: none.

## Reply → next call

| Reply shows | Do |
|---|---|
| Text | The current instructions. Replace them with `set_agent_instructions`. |
| Empty text | No instructions are set. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |
| `upstream_protocol_error` -32000 `Internal error invoking tool 'get_agent_instructions'.` | `itemId` is not an Operations Agent (seen with a lakehouse ID). |
