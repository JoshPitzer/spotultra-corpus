---
plane: PowerBI
spotultra_id: "241"
operation_id: GoalsStatusRules_(Preview)_Get
capability: scorecards-goals/goal-status-rules/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 241 — GoalsStatusRules_(Preview)_Get

## Commonly confused with

### PowerBI 240 — GoalsStatusRules_(Preview)_Delete

This removes the status rules rather than reading them.

Choose PowerBI 240 when: the goal's status rules should be permanently removed.
Choose this operation when: the goal is only to see the goal's current status rules.

### PowerBI 242 — GoalsStatusRules_(Preview)_Post

This writes/defines new status rules for the goal rather than only reading the current ones.

Choose PowerBI 242 when: the goal's status rules need to be defined or replaced.
Choose this operation when: only viewing the goal's existing status rules is needed, with no change.
