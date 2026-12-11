Renames an item or changes its description; returns the updated record. To change its content use `update_item_definition`; to move it to a folder use `bulk_move_items`.

Writes are sent immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_item","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>","Details":{"displayName":"Sales v2"}}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `ItemId` | Always. | `"<item id>"` |
| `Details` | Always: the fields to change. | `{"description":"Monthly sales"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The updated item record | Done. |
| `errorCode: EntityNotFound` | Wrong item ID or workspace. |
