---
plane: PowerBI
spotultra_id: "273"
operation_id: Reports_GetReports
capability: reports/reports/list
method: GET
path: /v1.0/myorg/reports
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 273 — Reports_GetReports

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "273"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Returns a list of reports from **My workspace**. (`paths["/v1.0/myorg/reports"]["get"].summary`)
This API also returns shared reports and reports from shared apps. Reports that reside in shared workspaces can be accessed using the Get Reports In Group API. (`paths["/v1.0/myorg/reports"]["get"].description`)
Since paginated reports (RDL) don't have a dataset, the dataset ID value in the API response for paginated reports isn't displayed. (`paths["/v1.0/myorg/reports"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-reports

Required Scope: `Report.ReadWrite.All` or `Report.Read.All`.
Interface: `GET https://api.powerbi.com/v1.0/myorg/reports` — no path or query parameters.
Response: 200 OK returns a `Reports` object (an OData response wrapper with a `value` array of `Report` items).
Sample response fields per report include `datasetId`, `id`, `name`, `webUrl`, `embedUrl`.
No explicit "Permissions" subsection (unlike the In Group variant) and no numeric rate limit or additional "Limitations" section is stated on this page.
