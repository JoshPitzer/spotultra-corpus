Renames a folder; returns the updated record. To change its parent use `move_folder`.

Writes are sent immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>","Details":{"displayName":"Finance 2026"}}}
```

## Parameters

Required: `WorkspaceId`, `FolderId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `FolderId` | Always. | `"<folder id>"` |
| `Details` | Always: the new name. | `{"displayName":"Finance 2026"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The updated folder record | Done. |
| `isError: true` with `errorCode` | Not renamed: read `message`. |
