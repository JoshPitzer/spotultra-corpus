---
plane: PowerBI
spotultra_id: "72"
operation_id: Apps_GetReport
capability: apps/installed-apps/get-report
method: GET
path: /v1.0/myorg/apps/{appId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 72 — Apps_GetReport

## Spec source

`tools/sources/authoring/apps/actions/installed-apps.json` — the operation located by `"x-spotultra-spotultra-id": "72"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/installed-apps.json` (spec record)

"Returns the specified report from the specified app." (`paths["/v1.0/myorg/apps/{appId}/reports/{reportId}"]["get"].summary`)
Required Scope: Report.ReadWrite.All or Report.Read.All (`paths["/v1.0/myorg/apps/{appId}/reports/{reportId}"]["get"].description`)
Limitations: "Service principal authentication isn't supported." (`paths["/v1.0/myorg/apps/{appId}/reports/{reportId}"]["get"].description`)
`Report` fields: `id` (uuid); `appId` — "returned only if the report belongs to an app" (`definitions["ReportBaseProperties"].properties.appId.description`); `datasetId`; `name` — "The name of the report. App reports start with the prefix [App]." (`definitions["ReportBaseProperties"].properties.name.description`); `description`; `webUrl`; `embedUrl`; `reportType` (enum: PaginatedReport, PowerBIReport); `originalReportId`; `isOwnedByMe`; `format`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/apps/get-report

Request: `GET https://api.powerbi.com/v1.0/myorg/apps/{appId}/reports/{reportId}`.
URI parameters: `appId` (path, required, string uuid) — the app ID; `reportId` (path, required, string uuid) — the report ID.
Response 200: a single `Report` object.
Sample response shows one report with `appId`, `datasetId`, `id`, `name`, `webUrl`, and `embedUrl` populated.
