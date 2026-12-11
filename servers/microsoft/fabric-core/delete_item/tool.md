Deletes an item. Deleting a parent also removes its dependent children (e.g. a Lakehouse's `SQLEndpoint`).

Destructive: get the person's explicit agreement, naming the item, first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"delete_item","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>"}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `ItemId` | Always. | `"<item id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Only `RequestId` and `Date` text | Deleted. |
| `errorCode: EntityNotFound` | Already deleted, or wrong ID or workspace. |
| `errorCode: OperationNotSupportedForItem` | A dependent child (e.g. `SQLEndpoint`): delete its parent instead, after the person agrees. |
