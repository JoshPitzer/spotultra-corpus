The workspace to create the item in (GUID).

```json
{"server_id":"microsoft/fabric-core","tool":"create_item","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Sales","type":"Lakehouse"}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
