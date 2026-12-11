The lakehouse (GUID) holding the role.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_delete_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","RoleName":"Sales"}}
```

- Find it: `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.

Error `UnknownError` `An unexpected error occurred while processing the request`: an ID that does not exist.
