Returns one rule in full: condition, action binding and classification. Read-only.

For all rules in brief use `get_playbook_rules`.

```json
{"mode":"call","server_id":"microsoft/operations-agent-configure","tool":"get_rule_details","arguments":{"ruleId":"<rule id>"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `ruleId`.

| Parameter | Use it when | Example |
|---|---|---|
| `ruleId` | Always: the rule's ID. | `"<rule id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `upstream_protocol_error` -32000 `Internal error invoking tool 'get_rule_details'.` | Seen for an unknown `ruleId`: take the ID from `get_playbook_rules`. |
| `arguments_invalid` | Nothing was sent: add `ruleId`. |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: a successful reply (no rules existed).
