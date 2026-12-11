Whether to include folders in nested folders. Default `true`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_folders","arguments":{"WorkspaceId":"<workspace id>","Recursive":false}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_folders","arguments":{"WorkspaceId":"<workspace id>","RootFolderId":"<folder id>","Recursive":false}}
```

- `false` without `RootFolderId`: only top-level folders.
