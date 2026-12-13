The workspace that holds both folders (GUID).

```json
{"server_id":"microsoft/fabric-core","tool":"move_folder","arguments":{"WorkspaceId":"<workspace id>","FolderId":"<folder id>","Details":{"targetFolderId":"<folder id>"}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
