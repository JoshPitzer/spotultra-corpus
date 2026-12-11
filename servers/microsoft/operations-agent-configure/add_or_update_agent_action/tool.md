Adds an action the agent may take, or updates one with the same `id`.

Every call failed with HTTP 500 and saved nothing (see below). An action may send messages or change systems when the agent runs: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_agent_action","arguments":{"id":"<action id>","displayName":"Restart pipeline","description":"Restarts the load pipeline.","parameters":"[{\"name\":\"region\",\"description\":\"Region to reload\"}]"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `id`, `displayName`.

| Parameter | Use it when | Example |
|---|---|---|
| `id` | Always: the action's ID. | `"<action id>"` |
| `displayName` | Always: the action's name. | `"Restart pipeline"` |
| `description` | Telling the agent when to use it. | `"Restarts the load pipeline."` |
| `parameters` | The action takes inputs: a JSON array as a string. | `"[{\"name\":\"region\",\"description\":\"Region to reload\"}]"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `upstream_http_error`, `http_status` 500, `-32603` `The server was unable to complete your request due to an internal error` | Nothing saved (`get_agent_actions` stays `[]`). Seen for every call, on trial and F2 capacities: text or GUID `id`, with and without `description` and `parameters`. Do not retry; tell the person actions cannot be added through this tool. |
| `arguments_invalid` | Nothing was sent: add the properties named in `violations`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a successful add or update, and what an action does when the agent runs.
