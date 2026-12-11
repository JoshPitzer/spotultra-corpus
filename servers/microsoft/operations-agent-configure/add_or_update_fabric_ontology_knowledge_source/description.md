Text telling the agent what the ontology covers.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_fabric_ontology_knowledge_source","arguments":{"id":"<ontology id>","displayName":"Sales ontology","workspaceId":"<workspace id>","description":"Regions and their sales"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- An update replaces the whole source: leave it out and the saved description becomes empty.
