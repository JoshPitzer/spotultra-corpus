Lists only folders below this folder; the folder itself is not included.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_folders","arguments":{"WorkspaceId":"<workspace id>","RootFolderId":"<folder id>"}}
```

Error unknown folder: `errorCode: EntityNotFound` (not `FolderNotFound`).
