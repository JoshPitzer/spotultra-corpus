The workspace to delete (GUID). Confirm it with `get_workspace` first: a wrong ID deletes the wrong workspace.

```json
{"server_id":"microsoft/fabric-core","tool":"delete_workspace","arguments":{"WorkspaceId":"<workspace id>"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.

Error unknown or already deleted: `errorCode: WorkspaceNotFound`.
