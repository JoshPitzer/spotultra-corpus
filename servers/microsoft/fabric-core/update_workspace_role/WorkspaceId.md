The workspace holding the assignment (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_workspace_role","arguments":{"WorkspaceId":"<workspace id>","RoleAssignmentId":"<role assignment id>","Details":{"role":"Viewer"}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
