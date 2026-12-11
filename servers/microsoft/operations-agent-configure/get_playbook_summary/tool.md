Returns the playbook's business entities, concepts, attributes and data links. Read-only.

For the rules use `get_playbook_rules`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_playbook_summary","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

| Parameter | Use it when | Example |
|---|---|---|
| `playbookId` | Reading a playbook other than the committed one. | `"<playbook id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `No playbook has been generated for this agent.` | No playbook yet, or the last generation failed: run `generate_playbook`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a generated playbook (no generation completed, on trial or F2 capacity).
