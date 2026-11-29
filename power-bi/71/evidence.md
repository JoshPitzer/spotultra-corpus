---
plane: PowerBI
spotultra_id: "71"
operation_id: Apps_GetReports
capability: apps/installed-apps/list-reports
method: GET
path: /v1.0/myorg/apps/{appId}/reports
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 71 — Apps_GetReports

## Spec source

`tools/sources/authoring/apps/actions/installed-apps.json` — the operation located by `"x-spotultra-spotultra-id": "71"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/installed-apps.json` (spec record)

"Returns a list of reports from the specified app." (`paths["/v1.0/myorg/apps/{appId}/reports"]["get"].summary`)
Required Scope: Report.ReadWrite.All or Report.Read.All (`paths["/v1.0/myorg/apps/{appId}/reports"]["get"].description`)
Limitations: "Service principal authentication isn't supported." (`paths["/v1.0/myorg/apps/{appId}/reports"]["get"].description`)
`Report` fields: `id` (uuid); `appId` — "returned only if the report belongs to an app" (`definitions["ReportBaseProperties"].properties.appId.description`); `datasetId`; `name` — "The name of the report. App reports start with the prefix [App]." (`definitions["ReportBaseProperties"].properties.name.description`); `description`; `webUrl`; `embedUrl`; `reportType` (enum: PaginatedReport, PowerBIReport); `originalReportId` — "The actual report ID when the workspace is published as an app." (`definitions["ReportBaseProperties"].properties.originalReportId.description`); `isOwnedByMe` — "Indicates whether the current user has the ability to either modify or create a copy of the report." (`definitions["ReportBaseProperties"].properties.isOwnedByMe.description`); `format` — the report definition format type (PBIR/PBIRLegacy for PowerBIReport, RDL for PaginatedReport). The documentation also lists `users` and `subscriptions` properties, noting these are "(Empty value)"/"(Empty Value)" and "will be removed from the payload response in an upcoming release." (`definitions["DashboardUserProperties"].properties.users.description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/apps/get-reports

Request: `GET https://api.powerbi.com/v1.0/myorg/apps/{appId}/reports`.
URI parameter: `appId` (path, required, string uuid) — the app ID.
Response 200: `Reports`, an OData wrapper whose `value` array holds `Report` objects.
The 200 response's `value` array holds `Report` objects with `id` (string, uuid, always present) and optional string members such as `appId`, `datasetId`, `name`, `webUrl`, and `embedUrl`.
