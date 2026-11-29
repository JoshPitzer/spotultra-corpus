---
plane: PowerBI
spotultra_id: "225"
operation_id: Goals_(Preview)_GetByID
capability: scorecards-goals/goals/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 225 — Goals_(Preview)_GetByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goals.json` — the operation located by `"x-spotultra-spotultra-id": "225"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goals.json` (spec record)

"Returns a goal by ID from a scorecard." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})"]["get"].description`)
Response `200 OK`: `Goal` — "The goal object" (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})"]["get"].responses["200"].description`), with the same `Goal` schema as the list operation (`id`, `name`, `scorecardId`, `createdTime`, `lastModifiedTime`, `startDate`, `completionDate`, `parentId`, `notesCount`, `valuesFormatString`, `datesFormatString`, `description`, `hasStatusRules`, `statusRules`, `permissions`, `level`, `rank`, `goalValues`, `aggregations`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals(preview)/get-by-id

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})`, with optional parameters `GET .../goals({goalId})?expand={expand}`.
URI parameters: `goalId`, `groupId` and `scorecardId` are required uuid strings in the path, naming the goal, the workspace and the scorecard; `expand` (query, optional, string) — described in the spec only as "description".
