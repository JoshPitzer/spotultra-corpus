Returns one workspace: `displayName`, `description`, `type`, `capacityId`, `capacityRegion`, `capacityAssignmentProgress`, `licensingInfo`, and `oneLakeEndpoints` (`blobEndpoint`, `dfsEndpoint`). Use it when you have the ID; to find an ID use `list_workspaces`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_workspace","arguments":{"WorkspaceId":"<workspace id>"}}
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
