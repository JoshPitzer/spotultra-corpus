---
plane: PowerBI
spotultra_id: "236"
operation_id: GoalValues_(Preview)_PatchByID
capability: scorecards-goals/goal-values/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 236 — GoalValues_(Preview)_PatchByID

## Commonly confused with

### PowerBI 235 — GoalValues_(Preview)_GetByID

This reads the check-in without changing it.

Choose PowerBI 235 when: the goal is only to view this check-in's current values.
Choose this operation when: the goal is to change the values on this check-in.

### PowerBI 232 — GoalValues_(Preview)_Get

This lists all check-ins on the goal's timeline rather than updating one.

Choose PowerBI 232 when: the goal is to see every check-in recorded for the goal.
Choose this operation when: the goal is to change one specific check-in's values.

### PowerBI 233 — GoalValues_(Preview)_Post

This creates a new check-in for a timestamp that doesn't already have one, rather than updating an existing one.

Choose PowerBI 233 when: the goal is to add a check-in for a date that doesn't already have one.
Choose this operation when: the goal is to change the values on a check-in that already exists for a given date.

### PowerBI 234 — GoalValues_(Preview)_DeleteByID

This deletes the check-in rather than updating it.

Choose PowerBI 234 when: the goal is to permanently remove this check-in from the timeline.
Choose this operation when: the goal is to change this check-in's values while keeping it on the timeline.
