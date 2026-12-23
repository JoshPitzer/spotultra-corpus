Queries Fabric KQL databases and helps write KQL: table schema, and query examples. No `context`: tools take the KQL database's `workspaceId` and `itemId`, or `clusterUrl` with `databaseName` for any Kusto cluster.

To run KQL on a Fabric KQL database, use `spotultra_query` with `"language":"kql"`: it returns more than 1,000 rows and also runs management commands. This server is for schema and query examples.

Use instead: `microsoft/eventhouse-item` (the same tools with the database in `context`); `microsoft/warehouse` for T-SQL; `microsoft/activator` to alert on query results.

Needs `Item.ReadWrite.All` and `Item.Execute.All` when signed in with the user's own Entra app.

## Tools

| Tool | Use it to |
|---|---|
| `executeQuery` | Run KQL and get the rows (table `PrimaryResult`). |
| `getSchema` | See the tables and columns that fit a question. |
| `getSpecificKQLExamples` | Get KQL examples from this database's own usage. |
| `getGeneralKQLExamples` | Get public KQL examples for an operator or pattern. |

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/eventhouse","tool":"<tool name>"}`.

- `executeQuery`: `workspaceId`, `itemId`, `clusterUrl`, `databaseName`, `kqlQuery`, `maxRecords`
- `getGeneralKQLExamples`: `workspaceId`, `itemId`, `clusterUrl`, `databaseName`, `referenceText`
- `getSpecificKQLExamples`: `workspaceId`, `itemId`, `clusterUrl`, `databaseName`, `referenceText`
- `getSchema`: `workspaceId`, `itemId`, `clusterUrl`, `databaseName`, `referenceText`

## Across tools

- `itemId` is the KQL database, not its Eventhouse: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'KQLDatabase'"}` gives `value[].id` and `value[].hierarchy.workspace.id`.
- Order: `getSchema` (or `executeQuery` with `.show tables`), examples if needed, then `executeQuery`.
- Read-only: management commands other than `.show` are refused.
- `executeQuery` needs `maxRecords` (1–1000) even where the schema marks it optional; extra rows are dropped without a flag.
- `getSchema`, `getSpecificKQLExamples` and `getGeneralKQLExamples` use Copilot: they need a paid capacity (worked on F2; a trial capacity returns "Your SKU is not supported for this action") and a database with tables.
- The first of those calls after connecting may return `-31000 Authentication failed.`: call again.
