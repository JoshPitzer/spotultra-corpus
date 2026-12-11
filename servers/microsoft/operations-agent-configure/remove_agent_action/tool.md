Removes an action from the agent.

Saved immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"remove_agent_action","arguments":{"actionId":"<action id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `actionId`.

| Parameter | Use it when | Example |
|---|---|---|
| `actionId` | Always: the action's `id`. | `"<action id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Action '<id>' not found.` (error) | No action with that ID: read the IDs with `get_agent_actions`. |
| `arguments_invalid` | Nothing was sent: add `actionId`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a successful removal (no action could be added).
