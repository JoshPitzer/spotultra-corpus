The item's workspace (GUID).

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_delete_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","RoleName":"Sales"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only; no gateway `context` on fabric-core.
