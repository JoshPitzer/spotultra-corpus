---
plane: PowerBI
spotultra_id: "229"
operation_id: Goals_(Preview)_GetRefreshHistory
capability: scorecards-goals/goals/get-refresh-history
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 229 — Goals_(Preview)_GetRefreshHistory

## Commonly confused with

### PowerBI 225 — Goals_(Preview)_GetByID

This reads the goal's own current properties, not its refresh history.

Choose PowerBI 225 when: the goal is to see this goal's own current name, dates, description, or other properties.
Choose this operation when: the goal is to see the goal's history of past refresh attempts.

### PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

This triggers a NEW refresh of the goal's current value rather than reading the history of past refreshes.

Choose PowerBI 230 when: the goal is to schedule a new refresh of the goal's current value.
Choose this operation when: the goal is to see the history of refreshes that already happened.

### PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

This triggers a NEW refresh of the goal's target value rather than reading the history of past refreshes.

Choose PowerBI 231 when: the goal is to schedule a new refresh of the goal's target value.
Choose this operation when: the goal is to see the history of refreshes that already happened.

### PowerBI 226 — Goals_(Preview)_PatchByID

This updates the goal's own properties rather than reading its refresh history.

Choose PowerBI 226 when: the goal is to change the goal's own properties.
Choose this operation when: the goal is to see the goal's history of past refresh attempts.

### PowerBI 222 — Goals_(Preview)_Get

This lists all goals on the scorecard rather than one goal's refresh history.

Choose PowerBI 222 when: the goal is to see every goal on the scorecard.
Choose this operation when: the goal is to see one specific goal's history of past refreshes.

### PowerBI 223 — Goals_(Preview)_Post

This creates a new goal rather than reading an existing goal's refresh history.

Choose PowerBI 223 when: the goal is to add a brand-new goal to the scorecard.
Choose this operation when: the goal is to see an existing goal's history of past refreshes.

### PowerBI 224 — Goals_(Preview)_DeleteByID

This deletes the goal rather than reading its refresh history.

Choose PowerBI 224 when: the goal is to permanently remove this goal from the scorecard.
Choose this operation when: the goal is to see this goal's history of past refreshes.

### PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

This disconnects the goal's current-value data source rather than reading past refresh outcomes.

Choose PowerBI 227 when: the goal is to disconnect the goal's current-value data connection.
Choose this operation when: the goal is to see the history of past refresh attempts on the goal.

### PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

This disconnects the goal's target-value data source rather than reading past refresh outcomes.

Choose PowerBI 228 when: the goal is to disconnect the goal's target-value data connection.
Choose this operation when: the goal is to see the history of past refresh attempts on the goal.
