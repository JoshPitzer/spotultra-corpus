`targetFolderId`: the new parent folder. `{}` moves the folder to the workspace root.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"move_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>","Details":{"targetFolderId":"<parent folder id>"}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"move_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>","Details":{}}}
```

Error `errorCode: InfiniteFolderHierarchyLoop`, "The folder can't be moved into any of its descents.": the target is inside the folder being moved.
