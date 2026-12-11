Activates the agent: it starts monitoring its data and can run its actions. Undo with `stop_agent`.

Get the person's agreement first: an active agent can run its actions, which may message people.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"start_agent","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

Parameters: none.

## Reply → next call

| Reply shows | Do |
|---|---|
| `upstream_protocol_error` -32000 `Internal error invoking tool 'start_agent'.` | Seen on trial and F2 capacities, on agents in state `Unconfigured` and `Inactive` with instructions and a data source but no completed playbook. Generate one with `generate_playbook` first. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a successful start (no playbook could be generated).
