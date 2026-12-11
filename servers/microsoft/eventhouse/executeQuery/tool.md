Runs a KQL query on a KQL database and returns JSON tables; the rows are in the table `PrimaryResult`. `microsoft/eventhouse-item` `executeQuery` does the same with the database in `context`. For a Warehouse or Lakehouse use `microsoft/warehouse`.

Read-only: management commands other than `.show` are refused, so nothing can be created, ingested or changed here.

```json
{"mode":"call","server_id":"microsoft/eventhouse","tool":"executeQuery","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","kqlQuery":"Sales | summarize Total=sum(Amount) by Region","maxRecords":25}}
```

## Parameters

Required: `workspaceId`, `itemId`, `kqlQuery`, `maxRecords` (the schema marks `maxRecords` optional; calls without it fail).

| Parameter | Use it when | Example |
|---|---|---|
| `workspaceId` | Always: the database's workspace. | `"<workspace id>"` |
| `itemId` | Always: the KQL database. | `"<kql database id>"` |
| `kqlQuery` | Always: the query. | `"Sales \| take 10"` |
| `maxRecords` | Always: most rows to return, 1–1000. | `25` |
| `clusterUrl` | Querying another cluster or database; with `databaseName`. | `"https://<cluster>.kusto.fabric.microsoft.com"` |
| `databaseName` | With `clusterUrl`: the database there. | `"<database name>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Tables[]` with `PrimaryResult` | Done: its `Columns` and `Rows` hold the result. Ignore `QueryProperties`. |
| `QueryCompletionInformation` `RowCount` equal to `maxRecords` | Rows may have been cut without notice: see `maxRecords`. |
| One table `Table_0` | Done: the reply of a `.show` command. |
| `Error in executing KQL query. cluster='…', database='…', Exception='…'` | The query failed: see `kqlQuery`. |
| `upstream_protocol_error` -32603 `Unknown server error: ArgumentException` | `itemId` is not a KQL database: see `itemId`. |
| `upstream_protocol_error` with `EntityNotFound` or `Not authorized to request mwc token` | Wrong id: see `itemId` and `workspaceId`. |
| `upstream_protocol_error` -32602 | A missing or lone argument: see `maxRecords` and `databaseName`. |
