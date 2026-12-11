Creates one data access role on a lakehouse, or replaces it with `DataAccessRoleConflictPolicy` `Overwrite`. Other roles are untouched; to replace the whole set use `onelake_create_or_update_data_access_roles`.

Changes who can read data, immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_or_update_single_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","decisionRules":[{"effect":"Permit","permission":[{"attributeName":"Path","attributeValueIncludedIn":["Files/sales"]},{"attributeName":"Action","attributeValueIncludedIn":["Read"]}]}],"members":{}}}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the item's workspace. | `"<workspace id>"` |
| `ItemId` | Always: the lakehouse. | `"<lakehouse id>"` |
| `DataAccessRoleConflictPolicy` | `Overwrite`: the role exists and should be replaced. | `"Overwrite"` |
| `Details` | Always: the role and its members. | `{"name":"Sales","decisionRules":[...],"members":{"microsoftEntraMembers":[{"tenantId":"<tenant id>","objectId":"<user object id>"}]}}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Role JSON (`name`, `kind`, `decisionRules`, `members`) and a `Location` header | Done. |
| `EntityConflict`, `OneSecurityDuplicateRoleName` | The role exists: resend with `DataAccessRoleConflictPolicy` `Overwrite` if the person agrees. |
| `RequestBodyValidationFailed`, `PolicyValidationError`, `InvalidObjectInPermissionsScope` | Nothing changed: fix `Details` as the message says. |
