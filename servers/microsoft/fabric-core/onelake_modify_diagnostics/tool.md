Turns OneLake diagnostic logging for a workspace on or off, and sets the lakehouse that receives the logs. Read the current setting with `onelake_get_settings`.

Applies immediately; enabling writes logs into the destination lakehouse. Get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_modify_diagnostics","arguments":{"WorkspaceId":"<workspace id>","Details":{"status":"Enabled","destination":{"type":"Lakehouse","lakehouse":{"referenceType":"ById","workspaceId":"<workspace id>","itemId":"<lakehouse id>"}}}}}
```

## Parameters

Required: `WorkspaceId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the workspace to log. | `"<workspace id>"` |
| `Details` | Always: status and, to enable the first time, destination. | `{"status":"Disabled"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Only `RequestId` and `Date` text, no error | Done (it answered at once). Confirm with `onelake_get_settings`. |
| `BadRequest`, `BadRequestMyFolder` (empty message) | No destination is stored for this workspace: send `destination`. Also returned for `Disabled` when diagnostics were never set up: nothing to do. |
| `InvalidInput`, `Diagnostics are being disabled, but destination information was still provided.` | Leave `destination` out with `Disabled`. |
| `EntityNotFound`, `ArtifactNotFound` | The destination lakehouse does not exist. |
