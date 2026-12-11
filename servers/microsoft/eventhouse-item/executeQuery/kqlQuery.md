The KQL to run: a query, or a `.show` management command.

```json
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"executeQuery","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"kqlQuery":"Sales | where Timestamp > ago(7d) | summarize Total=sum(Amount) by Region","maxRecords":25}}
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"executeQuery","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"kqlQuery":"Sales | getschema | project ColumnName, ColumnType","maxRecords":50}}
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"executeQuery","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"kqlQuery":".show tables","maxRecords":100}}
```

- `.show` replies have one table `Table_0` and no `PrimaryResult`.
- Every other dot command (`.create`, `.ingest`, `.set-or-append`, `.drop` …) fails. Tables, functions and policies can be created through the KQL database definition (api-operations `fabric/402`, part `DatabaseSchema.kql`); it refuses ingestion commands.
- Errors, inside `Error in executing KQL query. cluster='…', database='…', Exception='…'`:
  - `Control commands (starting with a dot '.') cannot be served from the query endpoint unless they are .show control commands.`
  - `Syntax error: … "@message": "Syntax error: Query operator expected."`: fix the KQL.
