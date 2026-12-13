The workspace to change (GUID), from `list_workspaces` `value[].id`.

```json
{"server_id":"microsoft/fabric-core","tool":"update_workspace","arguments":{"WorkspaceId":"<workspace id>","Details":{"description":"Sales reporting"}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.

Error unknown GUID: `errorCode: WorkspaceNotFound`.
