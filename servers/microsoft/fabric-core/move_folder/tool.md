Moves a folder, with its contents, under another folder of the same workspace or to the root; returns the folder record. To move items use `bulk_move_items`.

Writes are sent immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"move_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>","Details":{"targetFolderId":"<folder id>"}}}
```

## Parameters

Required: `WorkspaceId`, `FolderId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `FolderId` | Always: the folder to move. | `"<folder id>"` |
| `Details` | Always: the new parent, or `{}` for the root. | `{"targetFolderId":"<folder id>"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The folder record | Moved. No `parentFolderId` means the root. |
| `isError: true` with `errorCode` | Not moved: read `message`. |
