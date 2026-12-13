The item (GUID) that receives the shortcuts: a lakehouse.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_create_shortcuts_in_bulk","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"createShortcutRequests":[{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}},{"name":"Orders","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Files/orders"}}}]}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.

Error `BadRequest`, `NotFound`, `Item '<id>' is not found in workspace '<id>'`: nothing started.
