The workspace to list (GUID), from `list_workspaces` `value[].id`.

```json
{"server_id":"microsoft/fabric-core","tool":"list_items","arguments":{"WorkspaceId":"<workspace id>"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`. This server takes no gateway `context`: sending `context` gives `context_invalid`, and it cannot stand in for `WorkspaceId`.
