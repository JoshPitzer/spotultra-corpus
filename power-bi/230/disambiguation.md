---
plane: PowerBI
spotultra_id: "230"
operation_id: Goals_(Preview)_RefreshGoalCurrentValue
capability: scorecards-goals/goals/refresh-current-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalCurrentValue()
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

## Commonly confused with

### PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

This refreshes the TARGET value, not the current value.

Choose PowerBI 231 when: the goal's connected target value needs a fresh pull.
Choose this operation when: the goal's connected current value needs a fresh pull.

### PowerBI 229 — Goals_(Preview)_GetRefreshHistory

This reads past refresh history rather than triggering a new refresh.

Choose PowerBI 229 when: the goal is to see the outcomes of refreshes that already happened.
Choose this operation when: the goal is to schedule a brand-new refresh of the current value right now.

### PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

This disconnects the current-value connection rather than refreshing through it.

Choose PowerBI 227 when: the goal is to sever the current-value connection so it stops updating.
Choose this operation when: the goal is to pull a fresh value through the existing current-value connection.

### PowerBI 225 — Goals_(Preview)_GetByID

This reads the goal's own properties rather than refreshing its connected value.

Choose PowerBI 225 when: the goal is only to view the goal's current properties.
Choose this operation when: the goal is to schedule a refresh of the goal's connected current value.

### PowerBI 222 — Goals_(Preview)_Get

This lists all goals on the scorecard rather than refreshing one goal's value.

Choose PowerBI 222 when: the goal is to see every goal on the scorecard.
Choose this operation when: the goal is to refresh one specific goal's current value.

### PowerBI 223 — Goals_(Preview)_Post

This creates a new goal rather than refreshing an existing one's current value.

Choose PowerBI 223 when: the goal is to add a brand-new goal to the scorecard.
Choose this operation when: the goal is to refresh an existing goal's current value.

### PowerBI 224 — Goals_(Preview)_DeleteByID

This deletes the goal rather than refreshing its current value.

Choose PowerBI 224 when: the goal is to permanently remove this goal from the scorecard.
Choose this operation when: the goal is to schedule a refresh of this goal's current value.

### PowerBI 226 — Goals_(Preview)_PatchByID

This updates the goal's own properties rather than triggering a refresh of its connected current value.

Choose PowerBI 226 when: the goal is to change the goal's own properties directly.
Choose this operation when: the goal is to schedule a refresh of the goal's connected current value.

### PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

This disconnects the target-value connection rather than refreshing the current value.

Choose PowerBI 228 when: the goal is to disconnect the goal's target-value connection.
Choose this operation when: the goal is to refresh the goal's connected current value.
