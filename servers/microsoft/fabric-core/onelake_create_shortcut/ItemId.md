The item (GUID) that receives the shortcut: a lakehouse.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_create_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.
- Must be in `WorkspaceId`.

Error `EntityNotFound` `Item '<id>' is not found in workspace '<id>'`: wrong ID, or an item without OneLake storage (report, semantic model gave this).
