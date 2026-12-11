The workspace to create the folder in (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_folder","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Finance"}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
