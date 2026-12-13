Returns one workspace: `displayName`, `description`, `type`, `capacityId`, `capacityRegion`, `capacityAssignmentProgress`, `licensingInfo`, and `oneLakeEndpoints` (`blobEndpoint`, `dfsEndpoint`). Use it when you have the ID; a name that feeds a REST operation goes to `spotultra/api-operations` `operation_plan`, which resolves it.

```json
{"server_id":"microsoft/fabric-core","tool":"get_workspace","arguments":{"WorkspaceId":"<workspace id>"}}
```

## Parameters

Required: `WorkspaceId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The workspace record | Done. |
| `errorCode: WorkspaceNotFound` | Wrong ID, deleted, or no access: find it with `list_workspaces`. |
