---
plane: PowerBI
spotultra_id: "243"
operation_id: Scorecards_(Preview)_GetScorecardByReportId
capability: scorecards-goals/scorecards/get-by-report-id
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

## Spec source

`tools/sources/authoring/scorecards-goals/actions/scorecards.json` — the operation located by `"x-spotultra-spotultra-id": "243"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/scorecards.json` (spec record)

Reads a scorecard associated with an internal report ID. (`paths["/v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})"]["get"].description`)
`$expand`: "Accepts a comma-separated list of data types, which will be expanded inline in the response. Supports `goals`, `goalValues`, and `aggregations`." (`paths["/v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})"]["get"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/scorecards(preview)/get-scorecard-by-report-id

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})`, with optional parameters `GET .../GetScorecardByReportId(reportId={reportId})?$expand={$expand}`.
URI parameters: `groupId` and `reportId` are required uuid strings in the path, `reportId` naming the internal report that the scorecard is tied to. `$expand` (optional string query; accepted values quoted from the spec above) does not accept `notes`, unlike the Get By ID operation.
Response `200 OK` returns `Scorecard` — the scorecard, with `id`, `name`, `createdTime`, `lastModifiedTime`, `provisioningStatus`, `groupId`, `datasetId`, `reportId`, `description`, `permissions`, `columnSettings`, and (when expanded) `goals`.
Sample request: `GET .../GetScorecardByReportId(reportId={reportId})?$expand={$expand}`, with the optional `$expand` string nesting a further `$expand` under `goals`, demonstrating nested expansion of a goal's own goal values and aggregations.
