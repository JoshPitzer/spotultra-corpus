The workspace (GUID) of the item that receives the shortcut. Not the target's workspace: that goes in `Details.target.oneLake.workspaceId`.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_create_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only. fabric-core takes no gateway `context`: pass it here.

Errors:
- Not a GUID: text `Invalid arguments for tool onelake_create_shortcut`.
- Unknown workspace: `EntityNotFound` `The entity could not be found`.
