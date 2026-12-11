Creates a folder in a workspace, at the root or inside another folder; returns `id`, `displayName`, `parentFolderId`. Put items in it with `create_item` `folderId` or `bulk_move_items`.

Writes are sent immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_folder","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Finance"}}}
```

## Parameters

Required: `WorkspaceId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `Details` | Always: name and optional parent. | `{"displayName":"Q1","parentFolderId":"<folder id>"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The folder record | Created. Use `id` as `FolderId` or `folderId`. |
| `isError: true` with `errorCode` | Nothing was created: read `message`. |
