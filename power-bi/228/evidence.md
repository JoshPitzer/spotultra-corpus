---
plane: PowerBI
spotultra_id: "228"
operation_id: Goals_(Preview)_DeleteGoalTargetValueConnection
capability: scorecards-goals/goals/disconnect-target-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalTargetValueConnection()
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goals.json` — the operation located by `"x-spotultra-spotultra-id": "228"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goals.json` (spec record)

"Disconnects the target value of a goal." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalTargetValueConnection()"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalTargetValueConnection()"]["post"].description`)
Response `200 OK`: `Goal` — "The updated goal object after disconnect." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalTargetValueConnection()"]["post"].responses["200"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals(preview)/delete-goal-target-value-connection

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalTargetValueConnection()`.
URI parameters: all three are required uuid strings in the path — `goalId` names the goal, `groupId` the workspace and `scorecardId` the scorecard.
The `GoalRefreshHistory` schema separately confirms a `connectionType` enum of `Current`, `Target`, and `Status`, showing that a goal's current value and target value are tracked as distinct, independently connected data sources — consistent with this operation disconnecting only the target-value connection and leaving any current-value connection untouched.
