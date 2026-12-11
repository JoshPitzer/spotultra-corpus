Runs a KQL query on the KQL database named in `context` and returns JSON tables; the rows are in the table `PrimaryResult`. `microsoft/eventhouse` `executeQuery` does the same with the database in `arguments` instead. For a Warehouse or Lakehouse use `microsoft/warehouse`.

Read-only: management commands other than `.show` are refused, so nothing can be created, ingested or changed here.

`context.itemId` must be the KQL database's id (item type `KQLDatabase`), not its Eventhouse. `workspaceId` or `itemId` in `arguments` are ignored.

```json
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"executeQuery","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"kqlQuery":"Sales | summarize Total=sum(Amount) by Region","maxRecords":25}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'KQLDatabase'"}`: `itemId` is the KQL database `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `kqlQuery`, `maxRecords`.

| Parameter | Use it when | Example |
|---|---|---|
| `kqlQuery` | Always: the query. | `"Sales \| take 10"` |
| `maxRecords` | Always: most rows to return, 1–1000. | `25` |
| `activityTitle` | Never needed: a label with no effect on the reply. | `"Sales by region"` |
| `activityDescription` | Never needed: a label with no effect on the reply. | `"Sum of Amount per Region"` |
| `clusterUrl` | Querying another cluster or database; with `databaseName`. | `"https://<cluster>.kusto.fabric.microsoft.com"` |
| `databaseName` | With `clusterUrl`: the database there. | `"<database name>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Tables[]` with `PrimaryResult` | Done: its `Columns` and `Rows` hold the result. Ignore `QueryProperties`. |
| `QueryCompletionInformation` `RowCount` equal to `maxRecords` | Rows may have been cut without notice: see `maxRecords`. |
| One table `Table_0` | Done: the reply of a `.show` command. |
| `Error in executing KQL query. cluster='…', database='…', Exception='…'` | The query failed: see `kqlQuery`. |
| `upstream_protocol_error` -32603 `Unknown server error: ArgumentException` | `context.itemId` is not a KQL database: use the database's id. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item has `context.itemId`. |
| `context_required` | Add `context` with `workspaceId` and `itemId`. |
| `upstream_protocol_error` -32602 | See `databaseName`. |
| `arguments_invalid` | Add the missing argument it names (`maxRecords` is required). |
