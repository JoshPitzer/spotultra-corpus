The item (GUID) holding the shortcut.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_delete_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"Files","ShortcutName":"Sales"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.

Error `EntityNotFound`, `NotFound`, `Item '<id>' is not found in workspace '<id>'`.
