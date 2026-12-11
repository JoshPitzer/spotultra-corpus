Returns an item's definition: `definition.parts[]`, each `{path, payload, payloadType:"InlineBase64"}` with the file content base64-encoded. Use it to read or copy an item's content; for metadata only use `get_item`. Part layouts: `get_knowledge`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_item_definition","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>"}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `ItemId` | Always. | `"<item id>"` |
| `Format` | You need a format other than the type's default. | `"ipynb"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `definition.parts[]` | Done (seen for DataPipeline, Lakehouse, Reflex). Decode each `payload` from base64. |
| Text `null`, then text with `x-ms-operation-id` | Long-running (seen for Notebook, SemanticModel, Warehouse); this tool cannot return the result. Fetch it: `{"mode":"call","server_id":"spotultra/api-operations","tool":"operation_call","arguments":{"id":"fabric/92","input":{"path:operationId":"<x-ms-operation-id>"}}}`. The definition is in the JSON file at its `download.path`. `fabric/91` with the same input shows the status (`Succeeded`, `Failed`). |
| `errorCode: OperationNotSupportedForItem` | This item type has no definition (e.g. `SQLEndpoint`). |
| `errorCode: EntityNotFound` | Wrong item ID or workspace. |
