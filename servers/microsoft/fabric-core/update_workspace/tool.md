Renames a workspace or changes its description; returns the updated record.

Writes are sent immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_workspace","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Sales Analytics v2"}}}
```

## Parameters

Required: `WorkspaceId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `Details` | Always: the fields to change. | `{"displayName":"Sales Analytics v2"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The updated record | Done. |
| `errorCode: WorkspaceNotFound` | Wrong `WorkspaceId`: find it with `list_workspaces`. |
