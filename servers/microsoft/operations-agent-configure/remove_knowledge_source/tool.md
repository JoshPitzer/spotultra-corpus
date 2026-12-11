Disconnects the agent's data source. Needed before connecting a different one.

Saved immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"remove_knowledge_source","arguments":{"sourceId":"<source id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `sourceId`.

| Parameter | Use it when | Example |
|---|---|---|
| `sourceId` | Always: the source's `id`. | `"<source id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Knowledge source '<id>' removed successfully.` | Removed. |
| `Data source '<id>' not found.` (error) | No source with that ID: read the IDs with `get_agent_knowledge_sources`. |
| `arguments_invalid` | Nothing was sent: add `sourceId`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |
