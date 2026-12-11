Replaces the agent's instructions: what it watches and when it should act.

Saved immediately: get the person's agreement first. Read the current text with `get_agent_instructions` before changing part of it.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"set_agent_instructions","arguments":{"instructions":"Watch table Sales by Region. Flag a Region whose Amount drops below 60."},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `instructions`.

| Parameter | Use it when | Example |
|---|---|---|
| `instructions` | Always: the whole new text. | `"Watch table Sales by Region."` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Agent instructions updated successfully.` | Saved. Regenerate the rules with `generate_playbook`. |
| `arguments_invalid` | Nothing was sent: fix the `path` named in `violations`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |
