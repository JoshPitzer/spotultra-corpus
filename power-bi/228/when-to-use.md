---
plane: PowerBI
spotultra_id: "228"
operation_id: Goals_(Preview)_DeleteGoalTargetValueConnection
capability: scorecards-goals/goals/disconnect-target-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalTargetValueConnection()
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

## Use this when

- A goal's target value is automatically pulled from a data source, and you want to stop that automatic connection.
- You're switching a goal's target value from a connected, auto-refreshed source to a manually set value.
- A data source feeding a goal's target value is being retired or replaced, and the existing link needs to be severed first.
- You want to disconnect a goal's target-value source specifically, while leaving its current-value connection untouched.
- You need to stop a goal's target value from refreshing automatically without deleting the goal itself.
