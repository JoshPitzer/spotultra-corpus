The role's `name` from `onelake_list_data_access_roles`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_delete_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","RoleName":"Sales"}}
```

- Matched without regard to case: `sales` deletes `Sales`.

Error `EntityNotFound`, `OneSecurityRoleNotFound`, `Role '<name>' is not found`.
