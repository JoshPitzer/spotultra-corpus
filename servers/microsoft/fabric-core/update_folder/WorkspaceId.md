The workspace that holds the folder (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>","Details":{"displayName":"Finance 2026"}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
