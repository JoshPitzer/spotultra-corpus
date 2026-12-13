The workspace (GUID) of the item that receives the shortcuts.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_create_shortcuts_in_bulk","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"createShortcutRequests":[{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}},{"name":"Orders","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Files/orders"}}}]}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only; no gateway `context` on fabric-core.
