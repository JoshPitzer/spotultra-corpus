Runs one T-SQL batch on a Warehouse or a Lakehouse SQL analytics endpoint and returns the first result set as CSV. It is the same tool as `microsoft/warehouse` `execute_query`, which needs no `context`: prefer that one. For a KQL database use `microsoft/eventhouse-item` `executeQuery`.

Statements run at once, writes included: a Warehouse runs DDL and DML (CREATE, INSERT, UPDATE, DROP). Get the person's agreement before a write.

`context` is required, but the query runs on `arguments.itemId`, not on `context.itemId`. `context.itemId` must be an existing item you can open, of any type: give the same ids in both.

```json
{"mode":"call","server_id":"microsoft/warehouse-item","tool":"execute_query","context":{"workspaceId":"<workspace id>","itemId":"<warehouse id>"},"arguments":{"workspaceId":"<workspace id>","itemId":"<warehouse id>","query":"SELECT TOP 100 * FROM dbo.Sales"}}
```

## Parameters

Required: `workspaceId`, `itemId`, `query`.

| Parameter | Use it when | Example |
|---|---|---|
| `workspaceId` | Always: the item's workspace. | `"<workspace id>"` |
| `itemId` | Always: the Warehouse, Lakehouse or SQL analytics endpoint to query. | `"<warehouse id>"` |
| `query` | Always: the T-SQL to run. | `"SELECT TOP 100 * FROM dbo.Sales"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Query returned N rows.` and CSV in `content[0].resource.text` | Done. The first CSV line is the header. |
| `Query returned 0 rows.` and an empty CSV | The batch ran but returned no result set (e.g. a write). There is no affected-row count: SELECT to check. |
| `Error -32002: ` and a SQL Server message | The T-SQL failed: see `query`. |
| `Error -32002: ` and `DatamartNotFound` | `itemId` is not a Warehouse or Lakehouse: see `itemId`. |
| `upstream_protocol_error` with `EntityNotFound` or `Not authorized to request mwc token` | Wrong id: see `itemId` and `workspaceId`. |
| `context_required` | Add `context` with `workspaceId` and `itemId`. |
| `arguments_invalid` | Add the missing argument it names. |
