---
plane: PowerBI
spotultra_id: "234"
operation_id: GoalValues_(Preview)_DeleteByID
capability: scorecards-goals/goal-values/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 234 — GoalValues_(Preview)_DeleteByID

## Commonly confused with

### PowerBI 232 — GoalValues_(Preview)_Get

This lists all of a goal's check-ins rather than removing one.

Choose PowerBI 232 when: the goal is to see the full list of the goal's check-ins.
Choose this operation when: the goal is to permanently remove one specific check-in by its timestamp.

### PowerBI 233 — GoalValues_(Preview)_Post

This creates a new check-in, the inverse of this delete.

Choose PowerBI 233 when: the goal is to add a new check-in for a timestamp that doesn't already have one.
Choose this operation when: the goal is to remove an existing check-in by its timestamp.

### PowerBI 235 — GoalValues_(Preview)_GetByID

This reads a check-in without removing it.

Choose PowerBI 235 when: the goal is only to view a check-in's details for a given timestamp.
Choose this operation when: the goal is to permanently remove that check-in.

### PowerBI 236 — GoalValues_(Preview)_PatchByID

This modifies a check-in in place rather than removing it.

Choose PowerBI 236 when: the goal is to change the values on an existing check-in while keeping it on the timeline.
Choose this operation when: the goal is to remove the check-in from the timeline entirely.
