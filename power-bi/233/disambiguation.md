---
plane: PowerBI
spotultra_id: "233"
operation_id: GoalValues_(Preview)_Post
capability: scorecards-goals/goal-values/create
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 233 — GoalValues_(Preview)_Post

## Commonly confused with

### PowerBI 232 — GoalValues_(Preview)_Get

This lists the check-ins that already exist for the goal rather than creating one.

Choose PowerBI 232 when: the goal is to see the check-ins already recorded for the goal.
Choose this operation when: the goal is to record a brand-new check-in.

### PowerBI 234 — GoalValues_(Preview)_DeleteByID

This deletes an existing check-in rather than creating one.

Choose PowerBI 234 when: the goal is to permanently remove an existing check-in by its timestamp.
Choose this operation when: the goal is to add a new check-in.

### PowerBI 235 — GoalValues_(Preview)_GetByID

This reads one existing check-in rather than creating a new one.

Choose PowerBI 235 when: the goal is to view the details of a check-in that already exists.
Choose this operation when: the goal is to create a check-in that doesn't exist yet.

### PowerBI 236 — GoalValues_(Preview)_PatchByID

This updates an existing check-in rather than creating a new one.

Choose PowerBI 236 when: the goal is to change the values on a check-in that already exists for a given timestamp.
Choose this operation when: the goal is to record a check-in for a timestamp that doesn't already have one.
