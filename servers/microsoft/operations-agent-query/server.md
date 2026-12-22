Reads one Fabric Operations Agent, set in `context`: its state, configuration, monitored rules, and its operations (runs). Read-only.

Use instead: `microsoft/operations-agent-configure` to change or start the agent.

## Tools

| Tool | Use it to |
|---|---|
| `get_agent_summary` | See everything at once, as Markdown. |
| `get_agent_state` | Get the state only. |
| `get_monitored_rules` | List active monitored rules. |
| `query_operations` | List or count runs, with filters. |
| `get_operation_details` | Read one run in full. |

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/operations-agent-query","tool":"<tool name>"}`.

- `get_agent_summary`: none
- `get_agent_state`: none
- `get_monitored_rules`: none
- `get_operation_details`: `operationId`
- `query_operations`: `startTime`, `endTime`, `ruleName`, `status`, `stepType`, `actionName`, `top`, `countOnly`

## Across tools

- Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.
- `query_operations` takes every filter as a string (`top` `"10"`, `countOnly` `"true"`); invalid values are not rejected.
