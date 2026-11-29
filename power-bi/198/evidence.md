---
plane: PowerBI
spotultra_id: "198"
operation_id: Reports_GetReportsInGroup
capability: reports/reports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/reports
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 198 — Reports_GetReportsInGroup

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "198"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Returns a list of reports from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/reports"]["get"].summary`)
Since paginated reports (RDL) don't have a dataset, the dataset ID value in the API response for paginated reports isn't displayed. (`paths["/v1.0/myorg/groups/{groupId}/reports"]["get"].description`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports"]["get"].description`)
URI parameter: `groupId` (path, required, uuid) — described as "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/reports"]["get"].parameters[0].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/get-reports-in-group

Required Scope: `Report.ReadWrite.All` or `Report.Read.All`.
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports`.
Response: 200 OK returns a `Reports` object (an OData response wrapper with a `value` array of `Report` items).
Sample response fields per report include `datasetId`, `id`, `name`, `webUrl`, and `embedUrl`; the `Report` definition also documents `appId`, `description`, `format`, `isOwnedByMe`, `originalReportId`, `reportType`, `subscriptions`, and `users` as possible fields, noting the API returns a subset depending on the API called, caller permissions, and data availability.
No numeric rate limit or additional "Limitations" section is stated on this page.
