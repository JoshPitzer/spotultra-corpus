---
plane: PowerBI
spotultra_id: "232"
operation_id: GoalValues_(Preview)_Get
capability: scorecards-goals/goal-values/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 232 — GoalValues_(Preview)_Get

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-values.json` — the operation located by `"x-spotultra-spotultra-id": "232"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-values.json` (spec record)

"Reads goal value check-ins." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues"]["get"].description`)
Response `200 OK`: `GoalValues` — "The goal value check-ins" (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues"]["get"].responses["200"].description`), an OData wrapper with `value` (array of `GoalValue`).
`GoalValue` fields: `timestamp` ("The UTC timestamp of the goal value check-in. The time portion of the timestamp is zero." (`definitions["GoalValue"].properties.timestamp.description`)), `goalId`, `scorecardId`, `createdTime`, `lastModifiedTime`, `value` ("The goal current value" (`definitions["GoalValue"].properties.value.description`)), `target` ("The goal target value" (`definitions["GoalValue"].properties.target.description`)), `valueDisplayString`, `targetDisplayString`, `trend`, `forecast`, `status` (an integer ID: 0 Not started, 1 On track, 2 At risk, 3 Behind, 4 Overdue, 5 Completed), `notes` (array of `GoalNote`, populated when `$expand=notes` is used).
`$expand` (query, optional, string): "Accepts a comma-separated list of data types, which will be expanded inline in the response. Supports `notes`." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goal-values(preview)/get

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues`, with optional parameters `GET .../goalValues?$expand={$expand}`.
URI parameters: `goalId`, `groupId` and `scorecardId` are required uuid strings in the path, naming the goal, the workspace and the scorecard; `$expand` is an optional string query parameter.
Sample request/response shows each `goalValues` entry keyed by its own date-time `timestamp` and, when `$expand` names `notes`, carrying its attached `notes` array inline.
