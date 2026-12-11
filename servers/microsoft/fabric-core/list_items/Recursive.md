Whether to include items in nested folders. Default `true`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_items","arguments":{"WorkspaceId":"<workspace id>","Recursive":false}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_items","arguments":{"WorkspaceId":"<workspace id>","RootFolderId":"<folder id>","Recursive":false}}
```

- `false` without `RootFolderId`: only items at the workspace root, none inside folders.
- `false` with `RootFolderId`: only items directly in that folder.
