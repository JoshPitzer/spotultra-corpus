Lists folders in a workspace: `id`, `displayName`, `parentFolderId` (absent at the root). Use it to find a folder ID; for one known folder use `get_folder`; for the items in a folder use `list_items` `RootFolderId`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_folders","arguments":{"WorkspaceId":"<workspace id>"}}
```

## Parameters

Required: `WorkspaceId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `RootFolderId` | Only folders below one folder. | `"<folder id>"` |
| `Recursive` | `false`: only direct children (of the root or of `RootFolderId`). | `false` |
| `ContinuationToken` | An earlier reply gave `continuationToken`. | `"<continuationToken>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `value[]` | Folders, all levels by default. Rebuild the tree from `parentFolderId`. |
| `value: []` | No folders there. |
