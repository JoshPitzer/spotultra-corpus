Returns the agent's data source as a JSON array. Read-only.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_agent_knowledge_sources","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

Parameters: none.

## Reply → next call

| Reply shows | Do |
|---|---|
| `[]` | No source: add one with `add_or_update_eventhouse_knowledge_source` or `add_or_update_fabric_ontology_knowledge_source`. |
| `[{"id":"<kql database id>","type":"KustoDatabase","displayName":"Sales DB","description":"","workspaceId":"<workspace id>","connection":{"tableName":"<database name>","endpoint":"https://<cluster>.kusto.fabric.microsoft.com"}}]` | An Eventhouse source. `connection.tableName` holds the `databaseName` that was given. |
| `"type":"Ontology"`, `connection` values `null` | An ontology source. |
| `id` | Pass it as `sourceId` to `remove_knowledge_source`, or as `id` to update that source. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |
