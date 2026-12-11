The `id` of the source to remove, from `get_agent_knowledge_sources`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"remove_knowledge_source","arguments":{"sourceId":"<source id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- For an Eventhouse source it is the KQL database's item ID; for an ontology, the ontology's item ID.

Errors: unknown ID: `Data source '<id>' not found.`; missing: `arguments_invalid`, `must have required property 'sourceId'`.
