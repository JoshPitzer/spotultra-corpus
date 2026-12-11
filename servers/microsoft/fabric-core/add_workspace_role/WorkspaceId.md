The workspace to grant access to (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"add_workspace_role","arguments":{"WorkspaceId":"<workspace id>","Details":{"principal":{"id":"<principal id>","type":"User"},"role":"Viewer"}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
