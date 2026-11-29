---
plane: PowerBI
spotultra_id: "232"
operation_id: GoalValues_(Preview)_Get
capability: scorecards-goals/goal-values/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 232 — GoalValues_(Preview)_Get

## Use this when

- You want to see the full history of check-ins recorded for a goal, one entry per day it was updated.
- You need to track how a goal's current value and target value have changed over time.
- You want each check-in's status (such as On track, At risk, or Behind) across the goal's whole timeline.
- You want to pull each check-in's attached notes at the same time, using `$expand=notes`, without a separate call per date.
- You need a goal's trend and forecast figures across its recorded check-ins to understand its trajectory.
