Creates, reads, renames and deletes security roles of the connected semantic model and their table permissions (row-level security filters).

It cannot add or remove role members. To test a role's effect, run DAX as the role with `dax_query_operations` `Execute` and `impersonation`.

Writes are saved to the model in the service immediately and change what role members can see: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"security_role_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"East only","modelPermission":"Read"}]}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"CreatePermissions","permissionDefinitions":[{"roleName":"East only","tableName":"Sales","filterExpression":"Sales[Region] = \"East\""}]}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `GetEffectivePermissions`: `MemberCount`, `TablesWithRLS`, `TablesWithoutRLS` | Which tables the role filters. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
