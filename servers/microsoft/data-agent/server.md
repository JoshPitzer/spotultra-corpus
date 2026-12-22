Asks one published Fabric data agent, set in `context`, questions in plain language; the agent answers from its own data sources, with the rows as CSV. The server has one tool, named after the agent: `DataAgent_<agent name>`. Read-only.

Use instead: `microsoft/fabric-iq` or `microsoft/powerbi` to query a semantic model yourself with DAX; `microsoft/warehouse` (T-SQL) or `microsoft/eventhouse` (KQL) for other data.

Needs a paid capacity (a trial capacity cannot create data agents), the tenant's Copilot settings, and the agent published with a data source.

## Steps

1. Find the agent: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'DataAgent'"}` gives `value[].id` and `value[].hierarchy.workspace.id`.
2. Get the tool name: call `{"server_id":"microsoft/data-agent","tool":"<any name>","context":{"workspaceId":"<workspace id>","itemId":"<data agent id>"}}`. It is refused with `tool_not_found`, and `details.tools` lists the agent's tools; `DataAgent_<agent name>` is the one to call.
3. Ask with that tool and the same `context`.

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/data-agent","tool":"<tool name>"}`.

- `DataAgent_{agent_name}`: `userQuestion`
