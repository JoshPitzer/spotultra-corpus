---
plane: PowerBI
spotultra_id: "222"
operation_id: Goals_(Preview)_Get
capability: scorecards-goals/goals/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 222 — Goals_(Preview)_Get

## Commonly confused with

### PowerBI 223 — Goals_(Preview)_Post

This adds a new goal to the scorecard rather than listing existing ones.

Choose PowerBI 223 when: the goal is to create a brand-new goal on the scorecard.
Choose this operation when: the goal is to see the goals that already exist on the scorecard.

### PowerBI 224 — Goals_(Preview)_DeleteByID

This permanently deletes one specific goal from the scorecard rather than listing all goals.

Choose PowerBI 224 when: the goal is to permanently remove one specific goal from the scorecard.
Choose this operation when: the goal is to see the full list of the scorecard's goals rather than delete one.

### PowerBI 225 — Goals_(Preview)_GetByID

This retrieves ONE specific goal by id rather than listing ALL goals in the scorecard.

Choose PowerBI 225 when: the goal's ID is already known and only that one goal's details are needed.
Choose this operation when: every goal on the scorecard is needed, not just one.

### PowerBI 226 — Goals_(Preview)_PatchByID

This updates one existing goal's properties rather than listing them.

Choose PowerBI 226 when: the goal is to change an existing goal's properties.
Choose this operation when: the goal is only to read the current list of goals, not modify any of them.

### PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

This disconnects a goal's current-value data connection rather than listing goals.

Choose PowerBI 227 when: the goal is to disconnect one goal's current-value data connection.
Choose this operation when: the goal is to see the list of goals, not to change a goal's data connections.

### PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

This disconnects a goal's target-value data connection rather than listing goals.

Choose PowerBI 228 when: the goal is to disconnect one goal's target-value data connection.
Choose this operation when: the goal is to see the list of goals, not to change a goal's data connections.

### PowerBI 229 — Goals_(Preview)_GetRefreshHistory

This retrieves a goal's refresh history rather than listing goals.

Choose PowerBI 229 when: the goal is to see one goal's history of past refresh operations.
Choose this operation when: the goal is to see the current list of goals and their properties, not refresh history.

### PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

This triggers a refresh of a goal's current value rather than listing goals.

Choose PowerBI 230 when: the goal is to trigger a new refresh of one goal's current value.
Choose this operation when: the goal is only to read the existing list of goals.

### PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

This triggers a refresh of a goal's target value rather than listing goals.

Choose PowerBI 231 when: the goal is to trigger a new refresh of one goal's target value.
Choose this operation when: the goal is only to read the existing list of goals.
