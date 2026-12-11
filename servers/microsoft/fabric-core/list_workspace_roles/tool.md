Lists who has access to a workspace: each role assignment's `id`, `role`, and `principal` (`id`, `displayName`, `type`, and `userDetails.userPrincipalName` for users). Use it to see access or to get a `RoleAssignmentId`; for one assignment use `get_workspace_role`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_workspace_roles","arguments":{"WorkspaceId":"<workspace id>"}}
```

## Parameters

Required: `WorkspaceId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `ContinuationToken` | An earlier reply gave `continuationToken`. | `"<continuationToken>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `value[]` | Assignments. `id` is the `RoleAssignmentId` for the other role tools. |
| `errorCode: WorkspaceNotFound` | Wrong `WorkspaceId`. |
