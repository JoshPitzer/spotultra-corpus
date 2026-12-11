The most rows to return. Always give it.

```json
{"mode":"call","server_id":"microsoft/eventhouse","tool":"executeQuery","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","kqlQuery":"Sales | take 100","maxRecords":100}}
{"mode":"call","server_id":"microsoft/eventhouse","tool":"executeQuery","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","kqlQuery":"Sales | count","maxRecords":1}}
```

- Values below 1 return 1 row; values above 1000 return 1000.
- Rows past the limit are dropped without a flag; `QueryCompletionInformation` `RowCount` counts the rows returned. To know the total, run `| count`.
- Error `upstream_protocol_error` -32602 `Missing required properties: maxRecords`: add it (the schema calls it optional).
