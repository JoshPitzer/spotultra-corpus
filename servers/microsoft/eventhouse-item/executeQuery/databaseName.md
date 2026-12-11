The database to query on `clusterUrl`. Only together with `clusterUrl`.

```json
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"executeQuery","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"kqlQuery":"Sales | take 10","maxRecords":10,"clusterUrl":"https://<cluster>.kusto.fabric.microsoft.com","databaseName":"<database name>"}}
```

- A Fabric KQL database's display name works.
- Errors:
  - `upstream_protocol_error` -32602 `MCP tool request parameter 'clusterUrl and databaseName must be provided together' is not found`: add `clusterUrl`.
  - `Entity ID '<name>' of kind 'Database' was not found.` (in an `Error in executing KQL query` reply): no such database on that cluster.
