---
plane: PowerBI
spotultra_id: "233"
operation_id: GoalValues_(Preview)_Post
capability: scorecards-goals/goal-values/create
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 233 — GoalValues_(Preview)_Post

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-values.json` — the operation located by `"x-spotultra-spotultra-id": "233"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-values.json` (spec record)

"Creates a new goal value check-in." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues"]["post"].description`)
Request Body (`GoalValueCreateRequest`): `timestamp` (required, string date-time) — "The UTC timestamp of the goal value check-in. The time portion of the timestamp is zero." (`definitions["GoalValue"].properties.timestamp.description`); `value` (optional, number double) — "Optional. The current value of the goal." (`definitions["GoalValueCreateRequest"].properties.value.description`); `target` (optional, number double) — "Optional. The target value of the goal." (`definitions["GoalValueCreateRequest"].properties.target.description`); `trend` (optional, integer) — "Optional. The value trend of the goal." (`definitions["GoalValueCreateRequest"].properties.trend.description`); `forecast` (optional, number double) — "Optional. The value trend forecast of the goal." (`definitions["GoalValueCreateRequest"].properties.forecast.description`); `status` (optional, integer) — "Optional. The goal status ID." (`definitions["GoalValueCreateRequest"].properties.status.description`) (0 Not started, 1 On track, 2 At risk, 3 Behind, 4 Overdue, 5 Completed).
Response `200 OK`: `GoalValue` — "Created goal value object." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues"]["post"].responses["200"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goal-values(preview)/post

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues`.
URI parameters: all three are required uuid strings in the path — `goalId` names the goal, `groupId` the workspace and `scorecardId` the scorecard.
