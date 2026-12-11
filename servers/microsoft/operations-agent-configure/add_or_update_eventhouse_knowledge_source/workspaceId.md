The workspace that holds the KQL database. `context.workspaceId` is the agent's workspace; give both even when they are the same.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_eventhouse_knowledge_source","arguments":{"id":"<kql database id>","displayName":"Sales DB","workspaceId":"<workspace id>","endpoint":"https://<cluster>.kusto.fabric.microsoft.com","databaseName":"<database name>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Find it: `value[].hierarchy.workspace.id` of the source in the `search_catalog` reply that gave `id` (see `id`).
- Not checked against `context` or anything else: verify it yourself.
