---
plane: PowerBI
spotultra_id: "222"
operation_id: Goals_(Preview)_Get
capability: scorecards-goals/goals/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 222 — Goals_(Preview)_Get

## Use this when

- You want to see every goal currently defined on a specific scorecard in a workspace.
- You need to review the parent-child hierarchy and rank order of all goals on a scorecard at once.
- You want each goal's descriptive properties — name, description, dates, format strings, status-rule flag, and notes count — in a single pass.
- You want to check the caller's permission level (view, update current value, update target value, and so on) across all goals on a scorecard.
- You want to pull each goal's recent value check-ins or aggregated summary properties inline, without a separate call per goal, using `$expand`.
- You need the set of goal IDs on a scorecard as a starting point before reading, updating, or refreshing any one goal individually.
