Asks one published Fabric data agent a question in plain language. The agent queries its own data sources and answers in text, with the result rows as CSV. Read-only.

The server serves one data agent at a time, chosen by `context`, and has one tool, named after that agent: `DataAgent_<agent name>`. You cannot call it until you have the agent's IDs and the exact tool name.

## Steps

1. Find the data agent's `id` and its workspace `id` with `microsoft/fabric-core` `search_catalog`:
   ```json
   {"mode":"call","server_id":"microsoft/fabric-core","tool":"search_catalog","arguments":{"search":"","filter":"Type eq 'DataAgent'"}}
   ```
   Each `value[]` entry gives `id` (the data agent) and `hierarchy.workspace.id`. Narrow with `"search":"<name words>"`. In one known workspace, `list_items` without `Type` also lists them (`type: "DataAgent"`; `Type` cannot be `DataAgent`).
2. Get the tool name, and what the agent answers, by searching the server with that `context`:
   ```json
   {"mode":"search","server":"data-agent","detail_level":"summary","context":{"workspaceId":"<workspace id>","itemId":"<data agent id>"}}
   ```
   `servers[0].tools[0].tool` is the name to call (e.g. `DataAgent_sales_agent`); copy it exactly, never build it from the display name. Its `description` (also in `instructions`) is the agent's published description: what it can answer.
3. Ask, with the same `context`:
   ```json
   {"mode":"call","server_id":"microsoft/data-agent","tool":"DataAgent_<agent name>","arguments":{"userQuestion":"What is the total amount for each region?"},"context":{"workspaceId":"<workspace id>","itemId":"<data agent id>"}}
   ```

To ask another data agent, repeat steps 2–3 with its `context`.

## Parameters

Required: `userQuestion`; `context` with the data agent's `workspaceId` and `itemId` (on search too).

| Parameter | Use it when | Example |
|---|---|---|
| `userQuestion` | Always: one self-contained question. | `"What is the total amount for each region?"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `content[0].text` and a `resource` `file:///<name>.csv` | The answer; the result rows are in `resource.text`. `structuredContent.deepLinkUrl` opens the response in Fabric. |
| Text only, e.g. "I can't determine … from the available data" | The agent's data sources do not hold the answer: ask another agent or query the data directly. |
| `context_required` | Add `context` with the data agent's `workspaceId` and `itemId`, on search too. |
| `tool_not_found` | The tool name is wrong: do step 2 and copy `servers[0].tools[0].tool`. |
| `upstream_protocol_error` -32601 `Failed to get publish info` | The agent is not published: see below. |
| `upstream_protocol_error` -32601 `EndpointNotFound` | Seen when the agent's capacity was paused: the capacity must be running. |

## If the agent is not published

A data agent works only on a paid capacity (a trial capacity refuses to create one) and only once published with a data source. Get the person's agreement, then with `spotultra/api-operations` `operation_call`:
1. `fabric/700` add a data source: `{"path:workspaceId":"<workspace id>","path:dataAgentId":"<data agent id>","body:type":"FabricItem","body:itemReference.itemId":"<semantic model id>","body:itemReference.workspaceId":"<model workspace id>"}`. The item may be in another workspace. A reply `response_contract_violation` with `successful_write_response: true` still added it: do not resend.
2. `fabric/692` list its tables, then `fabric/697` `{"query:id":"<table element id>","body:isSelected":true}` to select each (a table brings its columns and measures).
3. `fabric/703` publish: `{"body:publishedDescription":"<what the agent answers>"}`. That text becomes the tool's description.
