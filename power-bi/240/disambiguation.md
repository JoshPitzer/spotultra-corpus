---
plane: PowerBI
spotultra_id: "240"
operation_id: GoalsStatusRules_(Preview)_Delete
capability: scorecards-goals/goal-status-rules/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 240 — GoalsStatusRules_(Preview)_Delete

## Commonly confused with

### PowerBI 241 — GoalsStatusRules_(Preview)_Get

This reads the goal's current status rules rather than removing them.

Choose PowerBI 241 when: the goal is only to see what status rules are currently defined on a goal.
Choose this operation when: the goal's status rules should be permanently removed.

### PowerBI 242 — GoalsStatusRules_(Preview)_Post

This defines or replaces the goal's status rules (its summary is "Creates or updates status rules of a goal," and its request body requires a `defaultOutput` with an optional `rules` list, indicating full set/replace semantics) rather than removing them.

Choose PowerBI 242 when: the goal should have status rules defined or replaced with a new set.
Choose this operation when: the goal should have no status rules at all afterward.
