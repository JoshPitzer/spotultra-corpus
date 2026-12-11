Lists or counts the agent's operations (its runs), filtered by time, rule, status, step type or action. Read-only.

For one operation in full use `get_operation_details`. Every parameter is a string, numbers and booleans included.

```json
{"mode":"call","server_id":"microsoft/operations-agent-query","tool":"query_operations","arguments":{"startTime":"2026-12-01T00:00:00Z","top":"10"},"context":{"workspaceId":"<workspace id>","itemId":"<operations agent id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'OperationsAgent'"}`: `itemId` is the Operations Agent `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: none. Filters combine.

| Parameter | Use it when | Example |
|---|---|---|
| `startTime` | Only operations from this time. | `"2026-12-01T00:00:00Z"` |
| `endTime` | Only operations up to this time. | `"2026-12-10T23:59:59Z"` |
| `ruleName` | Only operations of rules whose name contains this. | `"sales"` |
| `status` | Only operations with this status. | `"Failure"` |
| `stepType` | Only operations with a step of this type. | `"ActionExecuted"` |
| `actionName` | Only operations that ran an action whose name contains this. | `"restart"` |
| `top` | More or fewer than 20 results (max 100). | `"50"` |
| `countOnly` | Only the count. | `"true"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `{"totalMatching":0,"maxLimitReached":false,"results":[]}` | Nothing matched. Invalid filter values also get this reply, not an error: check them. |
| `results[]` | Pass an operation's ID to `get_operation_details`. |
| `arguments_invalid`, `must be string` | Nothing was sent: quote the value (`"10"`, `"true"`). |
| `context_required` | Nothing was sent: add `context` with `workspaceId` and the Operations Agent's `itemId`. |
| `upstream_protocol_error` -32601 `EntityNotFound` | No item with that `itemId` in that workspace, or no access. |

Not verified live: non-empty results and the effect of each filter (the agent had no operations).
