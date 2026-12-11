Deletes an empty folder. Move or delete its items (`bulk_move_items`, `delete_item`) and subfolders first.

Get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"delete_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>"}}
```

## Parameters

Required: `WorkspaceId`, `FolderId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `FolderId` | Always. | `"<folder id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Only `RequestId` and `Date` text | Deleted. |
| `errorCode: FolderNotEmpty` | It holds items or subfolders: see them with `list_items` `RootFolderId` and `list_folders` `RootFolderId`. |
