Connects a Fabric ontology as the agent's data source, or replaces that source's settings.

For a KQL database use `add_or_update_eventhouse_knowledge_source`. The agent holds one data source.

Saved immediately and not checked: wrong IDs are accepted. Get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"add_or_update_fabric_ontology_knowledge_source","arguments":{"id":"<ontology id>","displayName":"Sales ontology","workspaceId":"<workspace id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `id`, `displayName`, `workspaceId`.

| Parameter | Use it when | Example |
|---|---|---|
| `id` | Always: the ontology's item ID. | `"<ontology id>"` |
| `displayName` | Always: the source's name in the agent. | `"Sales ontology"` |
| `workspaceId` | Always: the ontology's workspace. | `"<workspace id>"` |
| `description` | Telling the agent what the ontology covers. | `"Regions and their sales"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Knowledge source '<displayName>' added successfully.` | Saved (also said for an update). Check with `get_agent_knowledge_sources`. |
| `The agent currently supports only one data source. Remove the existing source before adding a new one.` | Nothing saved: another source exists. Remove it with `remove_knowledge_source` first, if the person agrees. |
| `arguments_invalid` | Nothing was sent: add the properties named in `violations`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: that the agent reads data through such a source (no playbook generation completed, on trial or F2 capacity).
