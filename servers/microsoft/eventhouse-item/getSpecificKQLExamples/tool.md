Returns KQL examples curated or learned from this database's usage, ranked by `referenceText`. A database without such examples returns empty text: then use `getGeneralKQLExamples`.

Needs a paid Fabric capacity (F2 or more) with Copilot, and a database with tables. Otherwise Microsoft refuses with `isError: true` (see the reply table). Then use `executeQuery`.

```json
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"getSpecificKQLExamples","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"referenceText":"sales by region"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'KQLDatabase'"}`: `itemId` is the KQL database `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `referenceText`.

| Parameter | Use it when | Example |
|---|---|---|
| `referenceText` | Always: the request or KQL terms to rank by. | `"sales by region"` |
| `activityTitle` | Never needed: a label. | `"Find examples"` |
| `activityDescription` | Never needed: a label. | `"Examples for the request"` |
| `clusterUrl` | Reading another cluster's database; with `databaseName`. | `"https://<cluster>.kusto.fabric.microsoft.com"` |
| `databaseName` | With `clusterUrl`: the database there. | `"<database name>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Examples in `content[0].text` | Done (not seen in tests: new databases return empty text). |
| Empty `text` | The database has no curated examples: use `getGeneralKQLExamples`. |
| `isError: true`, `Your SKU is not supported for this action` | Trial capacity: use `executeQuery` (`.show tables`, `<Table> \| getschema`). |
| `isError: true`, `Database is empty` | The database has no tables. |
| `upstream_protocol_error` -31000 `Authentication failed.` | Seen on the first call after connecting: call once more. |
| `upstream_protocol_error` -32603 `Unknown server error: ArgumentException` | `context.itemId` is not a KQL database: use the database's id. |
| `arguments_invalid` | Add `referenceText`. |
