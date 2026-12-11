Returns the database's tables that fit `referenceText` as markdown: `## TABLES` (each table, its columns and types) and, when relevant, `## COLUMN SAMPLES AND STATS` (distinct values, ranges). It is cached and partial: for the complete current schema use `executeQuery` with `.show tables` or `<Table> | getschema`.

Needs a paid Fabric capacity (F2 or more) with Copilot, and a database with tables. Otherwise Microsoft refuses with `isError: true` (see the reply table). Then use `executeQuery`.

```json
{"mode":"call","server_id":"microsoft/eventhouse","tool":"getSchema","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","referenceText":"total sales amount by region"}}
```

## Parameters

Required: `workspaceId`, `itemId`, `referenceText`.

| Parameter | Use it when | Example |
|---|---|---|
| `workspaceId` | Always: the database's workspace. | `"<workspace id>"` |
| `itemId` | Always: the KQL database. | `"<kql database id>"` |
| `referenceText` | Always: the request or KQL terms to rank by. | `"total sales amount by region"` |
| `clusterUrl` | Reading another cluster's database; with `databaseName`. | `"https://<cluster>.kusto.fabric.microsoft.com"` |
| `databaseName` | With `clusterUrl`: the database there. | `"<database name>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `## TABLES` markdown in `content[0].text` | Done. Write the query and run it with `executeQuery`. |
| `isError: true`, `Your SKU is not supported for this action` | Trial capacity: use `executeQuery` (`.show tables`, `<Table> \| getschema`). |
| `isError: true`, `Database is empty` | The database has no tables. |
| `upstream_protocol_error` -31000 `Authentication failed.` | Seen on the first call after connecting: call once more. |
| `upstream_protocol_error` -32603 `Unknown server error: ArgumentException` | `itemId` is not a KQL database: see `itemId`. |
| `arguments_invalid` | Add `referenceText`. |
