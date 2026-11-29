---
plane: PowerBI
spotultra_id: "235"
operation_id: GoalValues_(Preview)_GetByID
capability: scorecards-goals/goal-values/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 235 — GoalValues_(Preview)_GetByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-values.json` — the operation located by `"x-spotultra-spotultra-id": "235"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-values.json` (spec record)

"Reads a goal value check-in by a UTC date timestamp." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})"]["get"].description`)
Response `200 OK`: `GoalValue` — "The goal value check-in" (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})"]["get"].responses["200"].description`), with the same `GoalValue` schema as the list operation (`timestamp`, `goalId`, `scorecardId`, `createdTime`, `lastModifiedTime`, `value`, `target`, `valueDisplayString`, `targetDisplayString`, `trend`, `forecast`, `status`, `notes`).
`$expand` (query, optional, string): "Accepts a comma-separated list of data types, which will be expanded inline in the response. Supports `notes`." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})"]["get"].parameters[4].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goal-values(preview)/get-by-id

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})`, with optional parameters `GET .../goalValues({timestamp})?$expand={$expand}`.
URI parameters: `goalId`, `groupId` and `scorecardId` are required uuid strings in the path, naming the goal, the workspace and the scorecard; `timestamp` is a required date string in the path that picks out the goal value by its timestamp; `$expand` is an optional string query parameter.
