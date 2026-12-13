The item (GUID) whose shortcuts to list: lakehouse, warehouse or KQL database.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_list_shortcuts","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>"}}
{"server_id":"microsoft/fabric-core","tool":"onelake_list_shortcuts","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<warehouse id>"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.
- A warehouse lists its system shortcuts too (`/Tables/dbo/<table>`, GUID names): do not change them.

Error `EntityNotFound` `Item '<id>' is not found in workspace '<id>'`: wrong ID, or a report or semantic model.
