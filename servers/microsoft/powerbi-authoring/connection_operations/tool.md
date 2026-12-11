Opens, lists and closes connections to semantic models in Fabric workspaces. Every other `powerbi-authoring` tool works through a connection: call `ConnectFabric` first.

Other tools take `connectionName`; without it they use the last connection used. The gateway can close its upstream session when idle or busy, which drops every connection: then connect again.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"connection_operations","arguments":{"request":{"operation":"ConnectFabric","workspaceId":"<workspace id>","semanticModelId":"<semantic model id>"}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"ListConnections"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `data.connectionName` (e.g. `<workspace>-<model>`) | Connected, and it is now the last-used connection. Pass it as `connectionName` to other tools when you hold several. |
| A name ending ` 2` | A second connection to the same model was opened. Reuse the first; `Disconnect` the extra. |
| `ListConnections` `Found 0 connections` | No connection (or the session was reset): `ConnectFabric`. |
| `Error connecting to Fabric: The remote server returned an error: (404) Not Found.` | No model with that name/ID in that workspace, or no access. |
