Lists an item's shortcuts in every folder, with each one's folder and target. Use it to find a shortcut's `path` for `onelake_get_shortcut` or `onelake_delete_shortcut`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_list_shortcuts","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>"}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the item's workspace. | `"<workspace id>"` |
| `ItemId` | Always: lakehouse, warehouse or KQL database. | `"<lakehouse id>"` |
| `ParentPath` | Only shortcuts in one folder and below. | `"Files"` |
| `ContinuationToken` | The previous reply gave a token. | `"<continuationToken>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `value[]` of `name`, `path` (leading `/`, e.g. `/Files`), `target` | Done. `{"value":[]}`: none (also for a folder that does not exist). |
| A continuation token | Call again with it in `ContinuationToken`. |
| `EntityNotFound`: `Item '<id>' is not found in workspace '<id>'` | Wrong `ItemId`, or an item without OneLake storage (report, semantic model). |
| Text `Invalid arguments for tool onelake_list_shortcuts` | An ID is not a GUID. |
