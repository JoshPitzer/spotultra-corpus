The most rows to return. Always give it.

```json
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"executeQuery","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"kqlQuery":"Sales | take 100","maxRecords":100}}
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"executeQuery","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"kqlQuery":"Sales | count","maxRecords":1}}
```

- Values below 1 return 1 row; values above 1000 return 1000.
- Rows past the limit are dropped without a flag; `QueryCompletionInformation` `RowCount` counts the rows returned. To know the total, run `| count`.
- Error `arguments_invalid` `must have required property 'maxRecords'`: add it.
