The KQL database's item ID (not the Eventhouse's). It is the source's ID in the agent.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_eventhouse_knowledge_source","arguments":{"id":"<kql database id>","displayName":"Sales DB","workspaceId":"<workspace id>","endpoint":"https://<cluster>.kusto.fabric.microsoft.com","databaseName":"<database name>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'KQLDatabase'"}` gives the KQL database as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- The ID of the agent's current source updates that source; any other ID is refused while a source exists.
- Not checked: a made-up ID was saved.
- It need not equal `databaseName`, whatever Microsoft's description says.
