---
plane: PowerBI
spotultra_id: "201"
operation_id: Reports_GetReportInGroup
capability: reports/reports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 201 — Reports_GetReportInGroup

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "201"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Returns the specified report from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}"]["get"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}"]["get"].description`)
URI parameters: `groupId` (path, required, uuid) — "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}"]["get"].parameters[0].description`); `reportId` (path, required, uuid) — "The report ID" (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}"]["get"].parameters[1].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-report-in-group

Required Scope: `Report.ReadWrite.All` or `Report.Read.All`.
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}`.
Response: 200 OK returns a `Report` object.
Sample response fields: `datasetId`, `id`, `name`, `webUrl`, `embedUrl`.
No numeric rate limit or additional "Limitations" section is stated on this page.
