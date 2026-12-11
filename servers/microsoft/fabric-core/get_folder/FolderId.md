The folder's ID (GUID), from `list_folders` `value[].id` or an item's `folderId`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>"}}
```

Error unknown ID: `errorCode: FolderNotFound`.
