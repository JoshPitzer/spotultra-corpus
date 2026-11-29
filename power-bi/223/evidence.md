---
plane: PowerBI
spotultra_id: "223"
operation_id: Goals_(Preview)_Post
capability: scorecards-goals/goals/add
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 223 — Goals_(Preview)_Post

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goals.json` — the operation located by `"x-spotultra-spotultra-id": "223"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goals.json` (spec record)

"Adds a new goal to a scorecard." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals"]["post"].description`)
Request Body (`GoalCreateRequest`): `name` (required, string) — "The goal name" (`definitions["Goal"].properties.name.description`); `startDate` (optional, string date-time) — "Optional. The UTC timestamp for the start date of the goal. The time portion of the timestamp is zero." (`definitions["GoalCreateRequest"].properties.startDate.description`); `completionDate` (optional, string date-time) — "Optional. The UTC timestamp for the completion date of the goal. The time portion of the timestamp is zero." (`definitions["GoalCreateRequest"].properties.completionDate.description`); `parentId` (optional, string) — "Optional. The ID of the parent goal, if defined." (`definitions["GoalCreateRequest"].properties.parentId.description`); `valuesFormatString` (optional, string) — "Optional. The custom format string for values." (`definitions["GoalCreateRequest"].properties.valuesFormatString.description`); `datesFormatString` (optional, string) — "Optional. The custom format string for dates." (`definitions["GoalCreateRequest"].properties.datesFormatString.description`)
Response `200 OK`: `Goal` — "The newly created goal." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals"]["post"].responses["200"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals(preview)/post

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals`.
URI parameters: `groupId` and `scorecardId` are required uuid strings in the path, naming the workspace and the scorecard respectively.
