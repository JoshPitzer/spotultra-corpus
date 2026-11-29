---
plane: PowerBI
spotultra_id: "274"
operation_id: Reports_DeleteReport
capability: reports/reports/delete
method: DELETE
path: /v1.0/myorg/reports/{reportId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 274 — Reports_DeleteReport

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "274"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Deletes the specified report from **My workspace**. (`paths["/v1.0/myorg/reports/{reportId}"]["delete"].summary`)
URI parameter: `reportId` (path, required, uuid) — "The report ID" (`paths["/v1.0/myorg/reports/{reportId}"]["delete"].parameters[0].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/delete-report

Required Scope: `Report.ReadWrite.All`.
Interface: `DELETE https://api.powerbi.com/v1.0/myorg/reports/{reportId}`.
Response: 200 OK, no body, on success.
No `groupId`/workspace path parameter (the target is always the caller's own My Workspace), no separate "Permissions" subsection noting service-principal-profile support (unlike the In Group variant), no `hardDelete` parameter, and no numeric rate limit or additional "Limitations" section is stated on this page.
