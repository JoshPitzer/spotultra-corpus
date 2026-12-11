The workspace (GUID) whose diagnostic logging to change.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_modify_diagnostics","arguments":{"WorkspaceId":"<workspace id>","Details":{"status":"Disabled"}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only; no gateway `context` on fabric-core.
