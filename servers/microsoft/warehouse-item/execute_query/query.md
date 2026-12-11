The T-SQL to run: one statement, or several separated by `;` that run in order as one batch.

```json
{"mode":"call","server_id":"microsoft/warehouse-item","tool":"execute_query","context":{"workspaceId":"<workspace id>","itemId":"<warehouse id>"},"arguments":{"workspaceId":"<workspace id>","itemId":"<warehouse id>","query":"SELECT Region, SUM(Amount) AS Total FROM dbo.Sales GROUP BY Region"}}
{"mode":"call","server_id":"microsoft/warehouse-item","tool":"execute_query","context":{"workspaceId":"<workspace id>","itemId":"<warehouse id>"},"arguments":{"workspaceId":"<workspace id>","itemId":"<warehouse id>","query":"CREATE TABLE dbo.Targets (Region varchar(20), Target int); INSERT INTO dbo.Targets VALUES ('East',120)"}}
{"mode":"call","server_id":"microsoft/warehouse-item","tool":"execute_query","context":{"workspaceId":"<workspace id>","itemId":"<warehouse id>"},"arguments":{"workspaceId":"<workspace id>","itemId":"<warehouse id>","query":"UPDATE dbo.Targets SET Target = 130 WHERE Region = 'East'; SELECT * FROM dbo.Targets"}}
```

- Only the first result set comes back: `SELECT 1; SELECT 2` returns only `1`. Statements without results (writes) do not count, so a write followed by a SELECT returns the SELECT.
- Every row comes back (2000 rows did): limit with `TOP` and name the columns.
- Warehouse: DDL and DML run. Lakehouse SQL analytics endpoint: tables are read-only.
- Errors, as `Error -32002: ` and the SQL Server message:
  - `Invalid object name 'dbo.X'.`: no such table or view.
  - `Could not find stored procedure 'SELEC'.`: the first word is not a T-SQL keyword.
  - `The external policy action 'Microsoft.Sql/Sqlservers/Databases/Schemas/Tables/Create' was denied on the requested resource.`: a table write on a Lakehouse SQL analytics endpoint; write to a Warehouse.
- Error `arguments_invalid` `must have required property 'query'`: `query` is missing.
