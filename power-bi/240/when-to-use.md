---
plane: PowerBI
spotultra_id: "240"
operation_id: GoalsStatusRules_(Preview)_Delete
capability: scorecards-goals/goal-status-rules/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 240 — GoalsStatusRules_(Preview)_Delete

## Use this when

- You want to remove the automatic status-computation rules currently defined on a specific goal.
- A goal's status rules were set up incorrectly and you want them cleared entirely rather than replaced.
- You're switching a goal from rule-driven status to manually set status and need the existing rules removed first.
- You want a specific goal's status rules removed, without deleting the goal or its check-in values.
