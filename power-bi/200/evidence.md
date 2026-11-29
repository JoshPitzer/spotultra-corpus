---
plane: PowerBI
spotultra_id: "200"
operation_id: Reports_DeleteReportInGroup
capability: reports/reports/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 200 — Reports_DeleteReportInGroup

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "200"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Deletes the specified report from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}"]["delete"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}"]["delete"].description`)
URI parameters: `groupId` (path, required, uuid) — "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}"]["delete"].parameters[0].description`); `reportId` (path, required, uuid) — "The report ID" (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}"]["delete"].parameters[1].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/delete-report-in-group

Required Scope: `Report.ReadWrite.All`.
Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}`.
Response: 200 OK, no body, on success.
No `hardDelete` parameter, no soft-delete/hard-delete distinction, and no numeric rate limit or additional "Limitations" section is stated on this page.
