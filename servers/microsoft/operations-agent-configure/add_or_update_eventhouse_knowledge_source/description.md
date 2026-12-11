Text telling the agent what the data holds.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_eventhouse_knowledge_source","arguments":{"id":"<kql database id>","displayName":"Sales DB","workspaceId":"<workspace id>","endpoint":"https://<cluster>.kusto.fabric.microsoft.com","databaseName":"<database name>","description":"Table Sales(Region, Amount)"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- An update replaces the whole source: leave it out and the saved description becomes empty.
