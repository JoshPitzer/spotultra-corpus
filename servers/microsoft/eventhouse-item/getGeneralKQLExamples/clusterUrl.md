The query URI of another Kusto cluster whose database the tool reads. Give `databaseName` with it.

```json
{"mode":"call","server_id":"microsoft/eventhouse-item","tool":"getGeneralKQLExamples","context":{"workspaceId":"<workspace id>","itemId":"<kql database id>"},"arguments":{"referenceText":"summarize by bin","clusterUrl":"https://<cluster>.<region>.kusto.windows.net","databaseName":"<database name>"}}
```

- The context database then only meters the AI usage (worked with a database on an F2 capacity); it must still be a KQL database you can open.
- Azure Data Explorer clusters work.
