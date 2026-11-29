---
plane: PowerBI
spotultra_id: "228"
operation_id: Goals_(Preview)_DeleteGoalTargetValueConnection
capability: scorecards-goals/goals/disconnect-target-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalTargetValueConnection()
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

## Commonly confused with

### PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

This does the same kind of thing but for the CURRENT-value connection, not the target-value connection.

Choose PowerBI 227 when: the goal's current-value data connection needs to be disconnected.
Choose this operation when: the goal's target-value data connection needs to be disconnected.

### PowerBI 226 — Goals_(Preview)_PatchByID

This is a general update to the goal's other properties, not this specific disconnect action.

Choose PowerBI 226 when: the goal is to change the goal's descriptive or structural properties, such as name or dates.
Choose this operation when: the goal is specifically to disconnect the target-value data connection.

### PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

This refreshes the target value through its existing connection rather than disconnecting its data source.

Choose PowerBI 231 when: the goal is to pull a fresh target value through the existing connection.
Choose this operation when: the goal is to sever the target-value connection so it stops updating automatically.

### PowerBI 225 — Goals_(Preview)_GetByID

This reads the goal's current details rather than changing its connections.

Choose PowerBI 225 when: the goal is only to view the goal's current details.
Choose this operation when: the goal is to disconnect the goal's target-value data connection.

### PowerBI 222 — Goals_(Preview)_Get

This lists all goals on the scorecard rather than acting on one goal's connection.

Choose PowerBI 222 when: the goal is to see every goal on the scorecard.
Choose this operation when: the goal is to disconnect one specific goal's target-value connection.

### PowerBI 223 — Goals_(Preview)_Post

This creates a new goal rather than disconnecting an existing one's data source.

Choose PowerBI 223 when: the goal is to add a brand-new goal to the scorecard.
Choose this operation when: the goal is to disconnect an existing goal's target-value connection.

### PowerBI 224 — Goals_(Preview)_DeleteByID

This deletes the whole goal, not just one of its connections.

Choose PowerBI 224 when: the goal is to permanently remove the entire goal from the scorecard.
Choose this operation when: the goal is to disconnect only the target-value connection, keeping the goal itself.

### PowerBI 229 — Goals_(Preview)_GetRefreshHistory

This reads the goal's refresh history rather than disconnecting a data source.

Choose PowerBI 229 when: the goal is to see this goal's history of past refresh operations.
Choose this operation when: the goal is to disconnect the goal's target-value connection.

### PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

This refreshes the current value rather than disconnecting the target-value connection.

Choose PowerBI 230 when: the goal is to trigger a new refresh of the goal's current value.
Choose this operation when: the goal is to disconnect the goal's target-value connection.
