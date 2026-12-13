The workspace's ID (GUID), from `list_workspaces` `value[].id`.

```json
{"server_id":"microsoft/fabric-core","tool":"get_workspace","arguments":{"WorkspaceId":"<workspace id>"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`. This server takes no gateway `context`; sending one gives `context_invalid`.

Errors: missing → gateway `arguments_invalid` (`rule: required`). Not a GUID → text "Invalid arguments for tool get_workspace". Unknown GUID → `errorCode: WorkspaceNotFound`.
