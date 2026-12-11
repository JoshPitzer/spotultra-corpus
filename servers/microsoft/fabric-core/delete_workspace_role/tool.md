Removes a user's, group's or service principal's access to a workspace.

It revokes access immediately: get the person's explicit agreement, naming the principal, first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"delete_workspace_role","arguments":{"WorkspaceId":"<workspace id>","RoleAssignmentId":"<role assignment id>"}}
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
| Only `RequestId` and `Date` text | Removed. |
| `isError: true` with `errorCode` | Not removed: read `message`. |
