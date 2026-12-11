The lakehouse (GUID) whose roles to list.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_list_data_access_roles","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>"}}
```

- Find it: `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.

Errors:
- `UniversalSecurityFeatureDisabledForArtifactType` `Universal security feature is disabled for the artifact type 'Warehouse'.`
- `UniversalSecurityFeatureDisabledForWorkspace` `Universal security feature is disabled for the workspace` (KQL database).
- `UnknownError` `An unexpected error occurred while processing the request`: an ID that does not exist.
