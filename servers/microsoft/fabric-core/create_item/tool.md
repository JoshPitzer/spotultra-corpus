Creates an item in a workspace, empty or from a definition. For definition part layouts call `get_knowledge` (Notebook, Dataflow, Lakehouse, Report, SemanticModel). To change an existing item use `update_item` or `update_item_definition`.

Writes are sent immediately: get the person's agreement first. Do not resend after a `null` reply: the item may exist already.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_item","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Sales Pipeline","type":"DataPipeline"}}}
```

## Parameters

Required: `WorkspaceId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `Details` | Always: name, type, and optional folder, definition or creation payload. | `{"displayName":"Sales","type":"Lakehouse"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The item record (`id`, `type`, `displayName`) | Created. |
| Text `null`, then text with `x-ms-operation-id` | Long-running, not finished, and success is not known yet (seen for Notebook with a definition, Warehouse, SemanticModel, Report). Check: `{"mode":"call","server_id":"spotultra/api-operations","tool":"operation_call","arguments":{"id":"fabric/91","input":{"path:operationId":"<x-ms-operation-id>"}}}` → `response.data.status`. |
| That check: `status: Succeeded` | Created. Find its `id` with `list_items` (filter by `Type`). |
| That check: `status: Failed` | Not created. `response.data.error.errorCode` and `message` say why (e.g. `InvalidNotebookContent`). Fix the definition and call again. |
| `isError: true` with `errorCode` | Nothing was created: read `message`. |

`Retry-After: 20` is advisory; operations seen here finished within 2 seconds.
