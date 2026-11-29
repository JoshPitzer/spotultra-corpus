---
plane: PowerBI
spotultra_id: "229"
operation_id: Goals_(Preview)_GetRefreshHistory
capability: scorecards-goals/goals/get-refresh-history
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 229 — Goals_(Preview)_GetRefreshHistory

## Use this when

- You want to see whether a goal's connected current value or target value has been refreshing successfully over time.
- A goal's value looks stale, and you want to check the timestamp and status of its most recent refresh attempts.
- A refresh is failing, and you need the specific failure reason — for example an authorization problem, a deleted dataset, or a missing model.
- You want to compare how the current-value and target-value connections on a goal have each been refreshing.
- You're troubleshooting a connected goal and need the history of past refresh outcomes before deciding whether to reconnect or refresh it again.
