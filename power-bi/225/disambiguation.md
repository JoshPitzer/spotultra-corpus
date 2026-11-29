---
plane: PowerBI
spotultra_id: "225"
operation_id: Goals_(Preview)_GetByID
capability: scorecards-goals/goals/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 225 — Goals_(Preview)_GetByID

## Commonly confused with

### PowerBI 222 — Goals_(Preview)_Get

This lists ALL goals on the scorecard rather than retrieving ONE.

Choose PowerBI 222 when: every goal on the scorecard is needed, not just one.
Choose this operation when: only one already-known goal's details are needed.

### PowerBI 223 — Goals_(Preview)_Post

This creates a new goal rather than reading an existing one.

Choose PowerBI 223 when: the goal is to add a brand-new goal to the scorecard.
Choose this operation when: the goal is to read the current details of a goal that already exists.

### PowerBI 224 — Goals_(Preview)_DeleteByID

This deletes the goal rather than reading it.

Choose PowerBI 224 when: the goal is to permanently remove this goal from the scorecard.
Choose this operation when: the goal is to view this goal's current details without removing it.

### PowerBI 226 — Goals_(Preview)_PatchByID

This writes changes to the goal rather than only reading it.

Choose PowerBI 226 when: the goal is to change this goal's properties.
Choose this operation when: the goal is only to view this goal's current properties.

### PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

This is a disconnect action on the goal's current-value connection, not a plain read.

Choose PowerBI 227 when: the goal is to disconnect this goal's current-value data connection.
Choose this operation when: the goal is only to view this goal's current details.

### PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

This is a disconnect action on the goal's target-value connection, not a plain read.

Choose PowerBI 228 when: the goal is to disconnect this goal's target-value data connection.
Choose this operation when: the goal is only to view this goal's current details.

### PowerBI 229 — Goals_(Preview)_GetRefreshHistory

This reads the goal's refresh HISTORY specifically, a different resource than the goal's own properties.

Choose PowerBI 229 when: the goal is to see this goal's history of past refresh operations.
Choose this operation when: the goal is to see this goal's own current properties, not its refresh history.

### PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

This triggers a refresh action rather than reading the goal.

Choose PowerBI 230 when: the goal is to trigger a new refresh of this goal's current value.
Choose this operation when: the goal is only to view this goal's current details.

### PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

This triggers a refresh action rather than reading the goal.

Choose PowerBI 231 when: the goal is to trigger a new refresh of this goal's target value.
Choose this operation when: the goal is only to view this goal's current details.
