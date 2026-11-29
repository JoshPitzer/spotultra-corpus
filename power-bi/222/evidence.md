---
plane: PowerBI
spotultra_id: "222"
operation_id: Goals_(Preview)_Get
capability: scorecards-goals/goals/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 222 — Goals_(Preview)_Get

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goals.json` — the operation located by `"x-spotultra-spotultra-id": "222"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goals.json` (spec record)

"Returns a list of goals from a scorecard." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals"]["get"].description`)
Response `200 OK`: `Goals` — "The list of scorecard goals" (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals"]["get"].responses["200"].description`), an OData wrapper object with `@odata.context` and `value` (array of `Goal`).
`Goal` object fields include: `id`, `name`, `scorecardId`, `createdTime`, `lastModifiedTime`, `startDate`, `completionDate`, `parentId` ("The ID of the parent goal, if defined." (`definitions["Goal"].properties.parentId.description`)), `notesCount`, `valuesFormatString`, `datesFormatString`, `description`, `hasStatusRules`, `statusRules`, `permissions` (`GoalPermissions` enum: None, View, UpdateCurrentValue, UpdateTargetValue, UpdateNotes, UpdateStatus, UpdateValues, All, and several combination values), `level` ("The nested level of the goal in the parent-child hierarchy of scorecard goals" (`definitions["Goal"].properties.level.description`)), `rank` ("The rank of the goal within the ordered set of sibling goals" (`definitions["Goal"].properties.rank.description`)), `goalValues` (array of `GoalValue`), `aggregations` (array of `GoalAggregation`).
`$expand` (query, optional, string): "Accepts a comma-separated list of data types, which will be expanded inline in the response. Supports `goalValues` and `aggregations`." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals"]["get"].parameters[2].description`)
`$select` (query, optional, string): "Allows the clients to select specific properties from the server." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals(preview)/get

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals`, with optional parameters `GET .../goals?$expand={$expand}&$select={$select}`.
URI parameters: `groupId` and `scorecardId` are required uuid strings in the path, naming the workspace and the scorecard; `$expand` and `$select` are optional string query parameters.
Sample response returns a `value` array of goal objects, each with `id`, `name`, `scorecardId`, `createdTime`, `lastModifiedTime`, `startDate`, `notesCount`, `hasStatusRules`, `permissions`, `level`, `rank`.
