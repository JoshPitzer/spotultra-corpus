---
plane: PowerBI
spotultra_id: "241"
operation_id: GoalsStatusRules_(Preview)_Get
capability: scorecards-goals/goal-status-rules/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 241 — GoalsStatusRules_(Preview)_Get

## Use this when

- You want to see exactly which status rules are currently configured on a specific goal.
- You need to know what a goal's status will be when none of its rules match (its `defaultOutput`).
- You're auditing how a goal's status gets computed — which fields and thresholds drive it from On track to At risk, Behind, or Overdue.
- You want to review a goal's existing rules before deciding how to change them.
- You need to confirm the current status rules match what was expected after they were set.
