The query URI of a Kusto cluster to query instead of the `itemId` database's own. Give `databaseName` with it.

```json
{"mode":"call","server_id":"microsoft/eventhouse","tool":"executeQuery","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","kqlQuery":"Sales | take 10","maxRecords":10,"clusterUrl":"https://<cluster>.kusto.fabric.microsoft.com","databaseName":"<database name>"}}
{"mode":"call","server_id":"microsoft/eventhouse","tool":"executeQuery","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","kqlQuery":"StormEvents | take 10","maxRecords":10,"clusterUrl":"https://<cluster>.<region>.kusto.windows.net","databaseName":"<database name>"}}
```

- Any reachable cluster works, Azure Data Explorer included; the query runs there.
- `workspaceId` and `itemId` must still name a KQL database you can open.
- A Fabric database's URI: `properties.queryServiceUri` from api-operations `fabric/392`, or `cluster='…'` in an error reply.
