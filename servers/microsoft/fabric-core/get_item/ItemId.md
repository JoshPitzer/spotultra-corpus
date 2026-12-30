The item's ID (GUID), from `list_items` `value[].id`, or the `id` of a `search_catalog` result.

```json
{"server_id":"microsoft/fabric-core","tool":"get_item","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on to a REST operation; otherwise, `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.

Error unknown ID: `errorCode: EntityNotFound`, `relatedResource.resourceType: Item`.
