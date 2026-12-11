Returns one role assignment: `id`, `role`, `principal.id`, `principal.type`. It does not include the principal's name: use `list_workspace_roles` for names.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_workspace_role","arguments":{"WorkspaceId":"<workspace id>","RoleAssignmentId":"<role assignment id>"}}
```

## Parameters

Required: `WorkspaceId`, `RoleAssignmentId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `RoleAssignmentId` | Always. | `"<role assignment id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The assignment | Done. |
| `errorCode: EntityNotFound` | No such assignment: list them with `list_workspace_roles`. |
