---
plane: PowerBI
spotultra_id: "216"
operation_id: Scorecards_(Preview)_Get
capability: scorecards-goals/scorecards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 216 — Scorecards_(Preview)_Get

## Spec source

`tools/sources/authoring/scorecards-goals/actions/scorecards.json` — the operation located by `"x-spotultra-spotultra-id": "216"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/scorecards.json` (spec record)

Returns a list of scorecards from a workspace. (`paths["/v1.0/myorg/groups/{groupId}/scorecards"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/scorecards(preview)/get

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards`, with optional parameters `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards?$top={$top}`.
URI parameters: `groupId` is a required uuid string in the path that identifies the workspace; `$top` is an optional int32 integer in the query that limits the response to the first n results.
Response `Scorecards` is the OData response wrapper for a Power BI scorecard collection, containing `@odata.context`, `@odata.count`, `@odata.nextLink` (link to the next page of results), and `value` (array of `Scorecard`).
Each `Scorecard` in the sample response carries `id`, `name`, `createdTime`, `lastModifiedTime`, `provisioningStatus`, `groupId`, `datasetId`, `reportId`, `permissions`, and `columnSettings` — the sample response does not include the `goals` array for the list operation.
