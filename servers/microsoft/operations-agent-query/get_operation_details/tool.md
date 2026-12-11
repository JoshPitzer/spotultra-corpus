Returns one operation (a run of the agent) in full: trigger, reasoning steps, recommendations, approval. Read-only.

Find operations with `query_operations`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"get_operation_details","arguments":{"operationId":"<operation id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `operationId`.

| Parameter | Use it when | Example |
|---|---|---|
| `operationId` | Always: the operation's ID. | `"<operation id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `No operation found with ID '<id>'.` (error) | Wrong ID: find it with `query_operations`. |
| `arguments_invalid` | Nothing was sent: add `operationId`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a successful reply (the agent had no operations).
