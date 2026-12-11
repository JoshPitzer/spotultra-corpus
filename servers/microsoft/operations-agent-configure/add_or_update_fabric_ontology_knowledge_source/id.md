The ontology's item ID. It is the source's ID in the agent.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_fabric_ontology_knowledge_source","arguments":{"id":"<ontology id>","displayName":"Sales ontology","workspaceId":"<workspace id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Ontology'"}` gives the ontology as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- The ID of the agent's current source updates that source; any other ID is refused while a source exists.
