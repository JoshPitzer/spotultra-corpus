---
plane: PowerBI
spotultra_id: "242"
operation_id: GoalsStatusRules_(Preview)_Post
capability: scorecards-goals/goal-status-rules/set
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 242 — GoalsStatusRules_(Preview)_Post

## Use this when

- You want a goal's status (On track, At risk, Behind, and so on) to be computed automatically from conditions you define, instead of set manually.
- You want to set the default status a goal should show when none of its rules match.
- You want to replace a goal's existing status rules with a new, complete set of conditions.
- You're configuring a threshold-based rule, such as flagging a goal as "At risk" when its value falls under a percentage of its target.
- You want to add status rules to a goal that doesn't have any yet.
