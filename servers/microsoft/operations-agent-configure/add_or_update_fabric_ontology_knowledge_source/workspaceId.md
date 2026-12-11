The workspace that holds the ontology. `context.workspaceId` is the agent's workspace; give both even when they are the same.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_fabric_ontology_knowledge_source","arguments":{"id":"<ontology id>","displayName":"Sales ontology","workspaceId":"<workspace id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

- Find it: `value[].hierarchy.workspace.id` of the source in the `search_catalog` reply that gave `id` (see `id`).
- Not checked: a made-up workspace ID was saved. Verify it yourself.
