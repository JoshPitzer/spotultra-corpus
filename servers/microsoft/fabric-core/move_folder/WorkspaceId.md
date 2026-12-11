The workspace that holds both folders (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"move_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>","Details":{"targetFolderId":"<folder id>"}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
