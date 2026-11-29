---
plane: PowerBI
spotultra_id: "242"
operation_id: GoalsStatusRules_(Preview)_Post
capability: scorecards-goals/goal-status-rules/set
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 242 — GoalsStatusRules_(Preview)_Post

## Commonly confused with

### PowerBI 241 — GoalsStatusRules_(Preview)_Get

This reads the current status rules without changing them.

Choose PowerBI 241 when: the goal is only to see a goal's existing status rules.
Choose this operation when: the goal's status rules need to be defined or replaced.

### PowerBI 240 — GoalsStatusRules_(Preview)_Delete

This removes the status rules entirely rather than defining or replacing them.

Choose PowerBI 240 when: the goal should end up with no status rules at all.
Choose this operation when: the goal should end up with a specific, defined set of status rules.
