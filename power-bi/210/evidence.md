---
plane: PowerBI
spotultra_id: "210"
operation_id: Reports_UpdateReportContentInGroup
capability: reports/report-lineage/update-report-content
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 210 — Reports_UpdateReportContentInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "210"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Updates the content of the specified report from the specified workspace with the content of a specified source report. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent"]["post"].summary`)
Specify the source report in the request body. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent"]["post"].description`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent"]["post"].description`)
Required Scope: Report.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/update-report-content-in-group

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent`.
Request body (`UpdateReportContentRequest`): `sourceType` (required, enumeration; the only defined value is `ExistingReport`, meaning use an existing report as the source of the content), `sourceReport` (required, a `SourceReport` object with `sourceReportId` and optionally `sourceWorkspaceId`).
Response: `200 OK` with a `Report` object.
