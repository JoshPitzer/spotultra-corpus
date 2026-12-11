Returns the agent's operational state as JSON. Read-only.

For everything about the agent use `get_agent_summary`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"get_agent_state","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

Parameters: none.

## Reply → next call

| Reply shows | Do |
|---|---|
| `{"agentState":"Unconfigured"}` | Seen for a new agent, and with instructions and a data source but no playbook. Also returned for an item that is not an Operations Agent (a lakehouse ID): check the item type. |
| `{"agentState":"Inactive"}` | Stopped. Start it with `operations-agent-configure` `start_agent`. |
| `{"agentState":"Active"}` | Monitoring (per Microsoft; not seen live). |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |
