The KQL database's query URI: its `properties.queryServiceUri`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_eventhouse_knowledge_source","arguments":{"id":"<kql database id>","displayName":"Sales DB","workspaceId":"<workspace id>","endpoint":"https://<cluster>.kusto.fabric.microsoft.com","databaseName":"<database name>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Read it with `spotultra/api-operations` `operation_call` `{"id":"fabric/395","input":{"path:workspaceId":"<workspace id>","path:kqlDatabaseId":"<kql database id>"}}`.
- Use the query URI, not `ingestionServiceUri`.
- Not checked.
