Returns one item's metadata: `id`, `type`, `displayName`, `description`, `workspaceId`, and `folderId` if it is in a folder. Use it when you have both IDs; to find an item use `list_items` or `search_catalog`. For its content use `get_item_definition`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_item","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>"}}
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
| The item record | Done. |
| `errorCode: EntityNotFound` | Wrong item ID, or the item is in another workspace. |
