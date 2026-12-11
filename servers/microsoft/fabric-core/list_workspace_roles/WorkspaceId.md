The workspace whose access to list (GUID), from `list_workspaces` `value[].id`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_workspace_roles","arguments":{"WorkspaceId":"<workspace id>"}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
