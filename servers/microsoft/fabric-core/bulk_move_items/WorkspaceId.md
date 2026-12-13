The workspace that holds the items and the folder (GUID). Items cannot move between workspaces.

```json
{"server_id":"microsoft/fabric-core","tool":"bulk_move_items","arguments":{"WorkspaceId":"<workspace id>","Details":{"items":["<item id>"]}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
