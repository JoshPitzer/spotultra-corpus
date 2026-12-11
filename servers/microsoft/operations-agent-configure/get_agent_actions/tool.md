Returns the agent's actions as a JSON array. Read-only.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_agent_actions","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

Parameters: none.

## Reply → next call

| Reply shows | Do |
|---|---|
| `[]` | No actions. |
| A record | Remove it with `remove_agent_action` and its `id`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a non-empty reply (no action could be added).
