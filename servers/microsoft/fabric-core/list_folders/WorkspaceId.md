The workspace whose folders to list (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_folders","arguments":{"WorkspaceId":"<workspace id>"}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
