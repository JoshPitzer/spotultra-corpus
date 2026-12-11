The source's name in the agent; the success reply repeats it.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_eventhouse_knowledge_source","arguments":{"id":"<kql database id>","displayName":"Sales DB","workspaceId":"<workspace id>","endpoint":"https://<cluster>.kusto.fabric.microsoft.com","databaseName":"<database name>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Any text; it need not be the database's own name.
