---
plane: PowerBI
spotultra_id: "226"
operation_id: Goals_(Preview)_PatchByID
capability: scorecards-goals/goals/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 226 — Goals_(Preview)_PatchByID

## Commonly confused with

### PowerBI 225 — Goals_(Preview)_GetByID

This reads the goal without changing it.

Choose PowerBI 225 when: the goal is only to view this goal's current properties.
Choose this operation when: the goal is to change this goal's properties.

### PowerBI 222 — Goals_(Preview)_Get

This lists all goals on the scorecard rather than updating one.

Choose PowerBI 222 when: the goal is to see every goal on the scorecard.
Choose this operation when: the goal is to change one specific goal's properties.

### PowerBI 223 — Goals_(Preview)_Post

This creates a new goal rather than updating an existing one.

Choose PowerBI 223 when: the goal is to add a goal that doesn't exist yet.
Choose this operation when: the goal is to change the properties of a goal that already exists.

### PowerBI 224 — Goals_(Preview)_DeleteByID

This deletes the goal rather than updating it.

Choose PowerBI 224 when: the goal is to permanently remove this goal from the scorecard.
Choose this operation when: the goal is to change this goal's properties while keeping it on the scorecard.

### PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

This disconnects ONE specific value-connection field (the current-value connection) rather than performing a general update of the goal's other properties.

Choose PowerBI 227 when: the goal is specifically to disconnect this goal's current-value data connection.
Choose this operation when: the goal is to change the goal's descriptive or structural properties, such as its name, dates, or hierarchy position.

### PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

This disconnects ONE specific value-connection field (the target-value connection) rather than performing a general update of the goal's other properties.

Choose PowerBI 228 when: the goal is specifically to disconnect this goal's target-value data connection.
Choose this operation when: the goal is to change the goal's descriptive or structural properties, such as its name, dates, or hierarchy position.

### PowerBI 229 — Goals_(Preview)_GetRefreshHistory

This reads the goal's refresh history rather than updating the goal.

Choose PowerBI 229 when: the goal is to see this goal's history of past refresh operations.
Choose this operation when: the goal is to change this goal's own properties.

### PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

This triggers a refresh of the goal's connected current value rather than editing the goal's own metadata fields directly.

Choose PowerBI 230 when: the goal is to trigger a new refresh of the goal's connected current value.
Choose this operation when: the goal is to directly change the goal's own properties, such as its name, dates, or format strings.

### PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

This triggers a refresh of the goal's connected target value rather than editing the goal's own metadata fields directly.

Choose PowerBI 231 when: the goal is to trigger a new refresh of the goal's connected target value.
Choose this operation when: the goal is to directly change the goal's own properties, such as its name, dates, or format strings.
