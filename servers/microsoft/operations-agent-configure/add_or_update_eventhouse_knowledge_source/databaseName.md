The KQL database's name, as queries use it (the database item's display name).

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_eventhouse_knowledge_source","arguments":{"id":"<kql database id>","displayName":"Sales DB","workspaceId":"<workspace id>","endpoint":"https://<cluster>.kusto.fabric.microsoft.com","databaseName":"<database name>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Saved as `connection.tableName` in `get_agent_knowledge_sources`, and as `Database` in `get_agent_summary`.
- Not checked.
