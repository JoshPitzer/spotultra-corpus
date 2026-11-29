---
plane: PowerBI
spotultra_id: "230"
operation_id: Goals_(Preview)_RefreshGoalCurrentValue
capability: scorecards-goals/goals/refresh-current-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalCurrentValue()
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goals.json` — the operation located by `"x-spotultra-spotultra-id": "230"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goals.json` (spec record)

"Schedules a refresh of the connected value of a goal." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalCurrentValue()"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalCurrentValue()"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals(preview)/refresh-goal-current-value

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalCurrentValue()`.
URI parameters: all three are required uuid strings in the path — `goalId` names the goal, `groupId` the workspace and `scorecardId` the scorecard.
Response: `202 Accepted` — "Empty response", indicating the refresh is scheduled asynchronously rather than completed synchronously within the call.
