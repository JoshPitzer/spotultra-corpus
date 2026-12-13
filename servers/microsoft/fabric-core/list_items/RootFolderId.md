Returns only items inside this folder: a `list_folders` `value[].id`.

```json
{"server_id":"microsoft/fabric-core","tool":"list_items","arguments":{"WorkspaceId":"<workspace id>","RootFolderId":"<folder id>"}}
{"server_id":"microsoft/fabric-core","tool":"list_items","arguments":{"WorkspaceId":"<workspace id>","RootFolderId":"<folder id>","Recursive":false}}
```

- Includes items in subfolders unless `Recursive` is `false`.
- Each item's `folderId` is its direct folder.

Error unknown folder: `errorCode: FolderNotFound`.
