The item to delete (GUID). Confirm it with `get_item` first: names repeat across types (a Lakehouse and its SQLEndpoint share one).

```json
{"server_id":"microsoft/fabric-core","tool":"delete_item","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.
