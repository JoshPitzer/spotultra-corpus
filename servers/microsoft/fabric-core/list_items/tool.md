Lists the items in one workspace: `id`, `type`, `displayName`, `description`, and `folderId` for items inside a folder. Use it to find an item ID in a known workspace; to search by name across workspaces use `search_catalog`.

Items include dependent children (e.g. the `SQLEndpoint` of each Lakehouse, the `KQLDatabase` of each Eventhouse).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_items","arguments":{"WorkspaceId":"<workspace id>","Type":"Lakehouse"}}
```

## Parameters

Required: `WorkspaceId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `Type` | Only one item type. | `"Report"` |
| `RootFolderId` | Only items in one folder (and its subfolders). | `"<folder id>"` |
| `Recursive` | `false`: only items directly in the folder (or the workspace root). | `false` |
| `ContinuationToken` | An earlier reply gave `continuationToken`. | `"<continuationToken>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `value[]` | Use `id` as `ItemId` in the item tools. |
| `value: []` | No item matches. |
| `errorCode: WorkspaceNotFound` | Wrong `WorkspaceId`. |
