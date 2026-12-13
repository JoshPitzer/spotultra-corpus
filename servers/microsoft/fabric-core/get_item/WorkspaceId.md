The workspace that holds the item (GUID).

```json
{"server_id":"microsoft/fabric-core","tool":"get_item","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Must be the item's own workspace: another workspace gives `errorCode: EntityNotFound`.
- Goes in `arguments`; this server takes no gateway `context`.
