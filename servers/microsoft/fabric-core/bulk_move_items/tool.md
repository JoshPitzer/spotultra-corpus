Moves one or more items into a folder, or to the workspace root, in one call; returns the moved items with their new `folderId`. To move a folder use `move_folder`.

Writes are sent immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"bulk_move_items","arguments":{"WorkspaceId":"<workspace id>","Details":{"items":["<item id>","<item id>"],"targetFolderId":"<folder id>"}}}
```

## Parameters

Required: `WorkspaceId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `Details` | Always: which items and where. | `{"items":["<item id>"],"targetFolderId":"<folder id>"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `value[]` | Moved. It also lists dependent children moved with their parents (a Lakehouse's `SQLEndpoint`). No `folderId` means the root. |
| `isError: true` with `errorCode` | Nothing was moved: read `message`. |
