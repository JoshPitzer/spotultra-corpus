---
plane: PowerBI
spotultra_id: "275"
operation_id: Reports_GetReport
capability: reports/reports/get
method: GET
path: /v1.0/myorg/reports/{reportId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 275 — Reports_GetReport

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "275"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Returns the specified report from **My workspace**. (`paths["/v1.0/myorg/reports/{reportId}"]["get"].summary`)
URI parameter: `reportId` (path, required, uuid) — "The report ID" (`paths["/v1.0/myorg/reports/{reportId}"]["get"].parameters[0].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-report

Required Scope: `Report.ReadWrite.All` or `Report.Read.All`.
Interface: `GET https://api.powerbi.com/v1.0/myorg/reports/{reportId}`.
Response: 200 OK returns a `Report` object.
Sample response fields: `datasetId`, `id`, `name`, `webUrl`, `embedUrl`.
No `groupId`/workspace path parameter (the target is always the caller's own My Workspace), no separate "Permissions" subsection noting service-principal-profile support (unlike the In Group variant), and no numeric rate limit or additional "Limitations" section is stated on this page.
