Returns the agent's active monitored rules (ID, name, description) as a JSON array. Read-only.

For a rule's condition and action use `operations-agent-configure` `get_rule_details`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"get_monitored_rules","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

Parameters: none.

## Reply → next call

| Reply shows | Do |
|---|---|
| `[]` | No rules: no playbook has been generated. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a non-empty reply (no playbook could be generated).
