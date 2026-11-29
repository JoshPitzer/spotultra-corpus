---
plane: PowerBI
spotultra_id: "235"
operation_id: GoalValues_(Preview)_GetByID
capability: scorecards-goals/goal-values/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 235 — GoalValues_(Preview)_GetByID

## Commonly confused with

### PowerBI 232 — GoalValues_(Preview)_Get

This lists ALL snapshots on the goal's timeline rather than retrieving ONE.

Choose PowerBI 232 when: every check-in recorded for the goal is needed, not just one.
Choose this operation when: only one already-known check-in, by its timestamp, is needed.

### PowerBI 233 — GoalValues_(Preview)_Post

This creates a new check-in rather than reading an existing one.

Choose PowerBI 233 when: the goal is to add a new check-in for a timestamp that doesn't already have one.
Choose this operation when: the goal is to read an existing check-in's current details.

### PowerBI 234 — GoalValues_(Preview)_DeleteByID

This deletes the check-in rather than reading it.

Choose PowerBI 234 when: the goal is to permanently remove this check-in.
Choose this operation when: the goal is to view this check-in's details without removing it.

### PowerBI 236 — GoalValues_(Preview)_PatchByID

This writes changes to the check-in rather than only reading it.

Choose PowerBI 236 when: the goal is to change the values on this check-in.
Choose this operation when: the goal is only to view this check-in's current values.
