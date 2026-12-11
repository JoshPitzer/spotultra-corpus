Deletes a workspace and everything in it.

Irreversible through this server and destructive: get the person's explicit agreement, naming the workspace, first. Check the contents with `list_items` before asking.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"delete_workspace","arguments":{"WorkspaceId":"<workspace id>"}}
```

## Parameters

Required: `WorkspaceId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Only `RequestId` and `Date` text | Deleted. |
| `errorCode: WorkspaceNotFound` | Already deleted, wrong ID, or no access. |
