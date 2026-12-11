Deletes one data access role from a lakehouse. Its members lose the access it gave.

Deletes immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_delete_data_access_role","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","RoleName":"Sales"}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`, `RoleName`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the item's workspace. | `"<workspace id>"` |
| `ItemId` | Always: the lakehouse. | `"<lakehouse id>"` |
| `RoleName` | Always: the role's name. | `"Sales"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Only `RequestId` and `Date` text, no error | Deleted. |
| `EntityNotFound`, `OneSecurityRoleNotFound` | No such role: check names with `onelake_list_data_access_roles`. |
