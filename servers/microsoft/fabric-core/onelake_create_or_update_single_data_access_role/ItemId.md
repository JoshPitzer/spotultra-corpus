The lakehouse (GUID) that gets the role.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_single_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.
- Item types without data access roles: see `onelake_list_data_access_roles` errors.
