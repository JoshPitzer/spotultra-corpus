The workspace to grant access to (GUID).

```json
{"server_id":"microsoft/fabric-core","tool":"add_workspace_role","arguments":{"WorkspaceId":"<workspace id>","Details":{"principal":{"id":"<principal id>","type":"User"},"role":"Viewer"}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
