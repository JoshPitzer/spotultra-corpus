Replaces an item's whole definition. Use it to change content; for name or description alone use `update_item`. Read the current definition with `get_item_definition` and send every part, changed or not.

Writes are sent immediately and overwrite the content: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_item_definition","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>","Details":{"definition":{"parts":[{"path":"pipeline-content.json","payload":"<base64>","payloadType":"InlineBase64"}]}}}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `ItemId` | Always. | `"<item id>"` |
| `Details` | Always: the full new definition. | `{"definition":{"parts":[...]}}` |
| `UpdateMetadata` | `true`: also apply name and description from a `.platform` part. | `true` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Only `RequestId` and `Date` text | Updated (seen for DataPipeline). |
| Text `null`, then text with `x-ms-operation-id` | Long-running, outcome unknown (seen for Notebook). Check: `{"mode":"call","server_id":"spotultra/api-operations","tool":"operation_call","arguments":{"id":"fabric/91","input":{"path:operationId":"<x-ms-operation-id>"}}}` → `response.data.status` `Succeeded`, or `Failed` with `error`. Do not resend before checking. |
| `isError: true` with `errorCode` | Nothing was changed: read `message`. |
