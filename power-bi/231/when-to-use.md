---
plane: PowerBI
spotultra_id: "231"
operation_id: Goals_(Preview)_RefreshGoalTargetValue
capability: scorecards-goals/goals/refresh-target-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalTargetValue()
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

## Use this when

- A goal's target value is connected to a data source, and you want to pull a fresh value right now instead of waiting for the next scheduled refresh.
- You've just updated the underlying data feeding a goal's target value and want that change reflected on the goal as soon as possible.
- You're preparing a scorecard for review and want each connected goal's target value to be as up to date as possible beforehand.
- You want to trigger a new refresh attempt on a goal's target-value connection after fixing a problem that previously caused it to fail.
