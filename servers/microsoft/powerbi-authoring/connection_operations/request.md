The operation to run and its fields.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"connection_operations","arguments":{"request":{"operation":"ConnectFabric","workspaceId":"<workspace id>","semanticModelId":"<semantic model id>"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"connection_operations","arguments":{"request":{"operation":"ConnectFabric","workspaceName":"<workspace name>","semanticModelName":"<model name>"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"connection_operations","arguments":{"request":{"operation":"ListConnections"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"connection_operations","arguments":{"request":{"operation":"GetConnection","connectionName":"<connection name>"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"connection_operations","arguments":{"request":{"operation":"Disconnect","connectionName":"<connection name>"}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `ConnectFabric` | `workspaceId` + `semanticModelId`, or `workspaceName` + `semanticModelName` (exact names) | `tenantName` (guest tenant, default `myorg`) |
| `ListConnections` | – | – |
| `GetConnection` | `connectionName` | – |
| `Disconnect` | – | `connectionName` (omitted: closes all) |
| `Help` | – | – |

- `operation` is case-insensitive. Keys are camelCase as shown; the `Help` examples' `"Operation"` key is refused by the gateway.
- `ConnectFabric` IDs: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'SemanticModel'"}` gives `semanticModelId` as `value[].id` and `workspaceId` as `value[].hierarchy.workspace.id`.
- `ConnectFabric` refuses `connectionName`: the name is made from workspace and model.
- After `Disconnect` of the last-used connection, other tools need `connectionName` until you use another connection.
- `Disconnect` success returns empty `content`.

Errors (`isError: true`, text in `content`):
- `ConnectFabric requires complete identifier pairs. Provide both WorkspaceName and SemanticModelName, both WorkspaceId and SemanticModelId, or both complete pairs.`
- `Forbidden parameters not allowed for ConnectFabric operation: ConnectionName`
- `Missing required parameters needed for GetConnection operation: ConnectionName`
- `Invalid operation: Foo. Supported operations: ConnectFabric, Disconnect, GetConnection, ListConnections, Help`
- No `operation`: gateway `arguments_invalid`, `must have required property 'operation'`.
