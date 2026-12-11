Returns the playbook's rules with name, description and condition summary, as a JSON array. Read-only.

For one rule's condition and action use `get_rule_details`; for the rules the agent monitors use `operations-agent-query` `get_monitored_rules`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_playbook_rules","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

| Parameter | Use it when | Example |
|---|---|---|
| `playbookId` | Reading a playbook other than the committed one. | `"<playbook id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `[]` | No rules: no playbook, a failed generation, or an unknown `playbookId`. Check with `get_generate_playbook_status`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a non-empty reply (no generation completed, on trial or F2 capacity).
