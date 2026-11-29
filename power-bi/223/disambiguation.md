---
plane: PowerBI
spotultra_id: "223"
operation_id: Goals_(Preview)_Post
capability: scorecards-goals/goals/add
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 223 — Goals_(Preview)_Post

## Commonly confused with

### PowerBI 222 — Goals_(Preview)_Get

This lists the goals that already exist on the scorecard rather than adding a new one.

Choose PowerBI 222 when: the goal is to see the goals already on the scorecard.
Choose this operation when: the goal is to add a new goal to the scorecard.

### PowerBI 224 — Goals_(Preview)_DeleteByID

This permanently removes an existing goal rather than adding a new one.

Choose PowerBI 224 when: the goal is to permanently remove an existing goal from the scorecard.
Choose this operation when: the goal is to add a brand-new goal to the scorecard.

### PowerBI 225 — Goals_(Preview)_GetByID

This reads one existing goal's details rather than adding a new one.

Choose PowerBI 225 when: the goal is to read the details of one goal that already exists.
Choose this operation when: the goal is to add a new goal to the scorecard.

### PowerBI 226 — Goals_(Preview)_PatchByID

This updates an existing goal's properties rather than creating a new goal.

Choose PowerBI 226 when: the goal is to change the properties of a goal that already exists.
Choose this operation when: the goal is to create a goal that doesn't exist yet.

### PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

This disconnects an existing goal's current-value data connection rather than creating a new goal.

Choose PowerBI 227 when: the goal is to disconnect an existing goal's current-value connection.
Choose this operation when: the goal is to add a brand-new goal to the scorecard.

### PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

This disconnects an existing goal's target-value data connection rather than creating a new goal.

Choose PowerBI 228 when: the goal is to disconnect an existing goal's target-value connection.
Choose this operation when: the goal is to add a brand-new goal to the scorecard.

### PowerBI 229 — Goals_(Preview)_GetRefreshHistory

This reads an existing goal's refresh history rather than creating a new goal.

Choose PowerBI 229 when: the goal is to see an existing goal's history of past refreshes.
Choose this operation when: the goal is to add a brand-new goal to the scorecard.

### PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

This triggers a refresh of an existing goal's current value rather than creating a new goal.

Choose PowerBI 230 when: the goal is to trigger a refresh of an existing goal's current value.
Choose this operation when: the goal is to add a brand-new goal to the scorecard.

### PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

This triggers a refresh of an existing goal's target value rather than creating a new goal.

Choose PowerBI 231 when: the goal is to trigger a refresh of an existing goal's target value.
Choose this operation when: the goal is to add a brand-new goal to the scorecard.
