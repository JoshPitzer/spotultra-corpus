Changes the role of an existing assignment; returns the assignment with the principal's `displayName` and `userDetails.userPrincipalName`. To grant new access use `add_workspace_role`; to remove access use `delete_workspace_role`.

It changes access immediately: get the person's explicit agreement, naming the principal and new role, first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_workspace_role","arguments":{"WorkspaceId":"<workspace id>","RoleAssignmentId":"<role assignment id>","Details":{"role":"Contributor"}}}
```

## Parameters

Required: `WorkspaceId`, `RoleAssignmentId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `RoleAssignmentId` | Always. | `"<role assignment id>"` |
| `Details` | Always: the new role. | `{"role":"Member"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The assignment with the new `role` | Done. |
| `error.code: arguments_invalid` | Nothing was sent: fix the field `violations[].path` names. |
| `isError: true` with `errorCode` | Not changed: read `message`. |
