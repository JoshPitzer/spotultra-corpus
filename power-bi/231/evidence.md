---
plane: PowerBI
spotultra_id: "231"
operation_id: Goals_(Preview)_RefreshGoalTargetValue
capability: scorecards-goals/goals/refresh-target-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalTargetValue()
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goals.json` — the operation located by `"x-spotultra-spotultra-id": "231"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goals.json` (spec record)

"Schedules a refresh of the target value of a goal." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalTargetValue()"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalTargetValue()"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals(preview)/refresh-goal-target-value

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalTargetValue()`.
URI parameters: all three are required uuid strings in the path — `goalId` names the goal, `groupId` the workspace and `scorecardId` the scorecard.
Response: `202 Accepted` — "Empty response", indicating the refresh is scheduled asynchronously rather than completed synchronously within the call.
