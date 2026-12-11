Returns one folder: `id`, `displayName`, `parentFolderId` (absent at the root), `workspaceId`. To find a folder use `list_folders`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>"}}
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
| The folder record | Done. |
| `errorCode: FolderNotFound` | Wrong folder ID or workspace: list them with `list_folders`. |
