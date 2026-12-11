Returns, as Markdown, the agent's state, instructions, data source, actions, monitored rules and last playbook status. Read-only.

Start here. For the state alone use `get_agent_state`; to change the agent use `operations-agent-configure`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"get_agent_summary","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

Parameters: none.

## Reply → next call

| Reply shows | Do |
|---|---|
| `## Agent State: <state>` and `###` sections | `(not configured)`, `(none configured)` or `(no playbook generated yet)` mark empty parts. |
| `### Data Sources` entries | Name, type (`KustoDatabase`, `Ontology`), description, `Artifact ID`, `Workspace`, `Database`, `Endpoint`. |
| `### Playbook Status: Failed` | The last generation failed: `operations-agent-configure` `get_generate_playbook_status` gives the error. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |
| `upstream_protocol_error` -32000 `Internal error invoking tool 'get_agent_summary'.` | `itemId` is not an Operations Agent (seen with a lakehouse ID). |
