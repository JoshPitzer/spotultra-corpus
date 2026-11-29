---
plane: PowerBI
spotultra_id: "224"
operation_id: Goals_(Preview)_DeleteByID
capability: scorecards-goals/goals/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 224 — Goals_(Preview)_DeleteByID

## Commonly confused with

### PowerBI 222 — Goals_(Preview)_Get

This lists all the goals on a scorecard rather than removing one.

Choose PowerBI 222 when: the goal is to see the full list of goals on the scorecard.
Choose this operation when: the goal is to permanently remove one specific goal from the scorecard.

### PowerBI 223 — Goals_(Preview)_Post

This creates a brand-new goal rather than removing an existing one.

Choose PowerBI 223 when: the goal is to add a new goal to the scorecard.
Choose this operation when: the goal is to permanently remove an existing goal from the scorecard.

### PowerBI 225 — Goals_(Preview)_GetByID

This reads one goal's current details rather than removing it.

Choose PowerBI 225 when: the goal is to read a goal's details without deleting it.
Choose this operation when: the goal is to permanently remove that goal from the scorecard.

### PowerBI 226 — Goals_(Preview)_PatchByID

This modifies a goal's properties in place rather than removing the goal.

Choose PowerBI 226 when: the goal is to change an existing goal's properties while keeping it on the scorecard.
Choose this operation when: the goal is to permanently remove the goal from the scorecard entirely.

### PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

This is a narrower action than full deletion: it disconnects only the goal's current-value data connection, leaving the goal itself in place.

Choose PowerBI 227 when: the goal is to disconnect the goal's current-value connection while keeping the goal on the scorecard.
Choose this operation when: the goal is to remove the goal itself, not just one of its data connections.

### PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

This is a narrower action than full deletion: it disconnects only the goal's target-value data connection, leaving the goal itself in place.

Choose PowerBI 228 when: the goal is to disconnect the goal's target-value connection while keeping the goal on the scorecard.
Choose this operation when: the goal is to remove the goal itself, not just one of its data connections.

### PowerBI 229 — Goals_(Preview)_GetRefreshHistory

This reads a goal's refresh history rather than removing the goal.

Choose PowerBI 229 when: the goal is to see a goal's history of past refresh operations.
Choose this operation when: the goal is to permanently remove that goal from the scorecard.

### PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

This triggers a refresh of a goal's current value rather than removing the goal.

Choose PowerBI 230 when: the goal is to trigger a refresh of a goal's current value.
Choose this operation when: the goal is to permanently remove that goal from the scorecard.

### PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

This triggers a refresh of a goal's target value rather than removing the goal.

Choose PowerBI 231 when: the goal is to trigger a refresh of a goal's target value.
Choose this operation when: the goal is to permanently remove that goal from the scorecard.
