The item (GUID) holding the shortcut: lakehouse, warehouse or KQL database.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_get_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"Files","ShortcutName":"Sales"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.

Error `EntityNotFound` `Item '<id>' is not found in workspace '<id>'`: wrong ID, or a report or semantic model.
