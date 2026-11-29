---
plane: PowerBI
spotultra_id: "227"
operation_id: Goals_(Preview)_DeleteGoalCurrentValueConnection
capability: scorecards-goals/goals/disconnect-current-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalCurrentValueConnection()
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

## Use this when

- A goal's current value is automatically pulled from a data source, and you want to stop that automatic connection.
- You're switching a goal's current value from a connected, auto-refreshed source to manually entered check-ins.
- A data source feeding a goal's current value is being retired or replaced, and the existing link needs to be severed first.
- You want to disconnect a goal's current-value source specifically, while leaving its target-value connection untouched.
- You need to stop a goal's current value from refreshing automatically without deleting the goal itself.
