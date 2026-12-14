---
plane: PowerBI
spotultra_id: "282"
operation_id: Reports_UpdateReportContent
capability: reports/report-lineage/update-report-content
method: POST
path: /v1.0/myorg/reports/{reportId}/UpdateReportContent
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 282 — Reports_UpdateReportContent

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "282"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Updates the content of the specified report from My workspace with the content of a specified source report. (`paths["/v1.0/myorg/reports/{reportId}/UpdateReportContent"]["post"].summary`)
Specify the source report in the request body. (`paths["/v1.0/myorg/reports/{reportId}/UpdateReportContent"]["post"].description`)
Required Scope: Report.ReadWrite.All. (`paths["/v1.0/myorg/reports/{reportId}/UpdateReportContent"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/update-report-content

No Permissions section is stated for this My-workspace variant — only a required scope is given.
Interface: `POST https://api.powerbi.com/v1.0/myorg/reports/{reportId}/UpdateReportContent`.
Request body (`UpdateReportContentRequest`): `sourceType` (required, enumeration; the only defined value is `ExistingReport`, meaning use an existing report as the source of the content), `sourceReport` (required, a `SourceReport` object with `sourceReportId` and optionally `sourceWorkspaceId`).
Response: `200 OK` with a `Report` object.

## Observed write scope

An independent actual request through this individual route succeeded against an accessible named-workspace resource, with separate group ownership checks and a fresh state readback. The scope guidance reflects that write-specific evidence. It does not infer write access from related GET behavior or establish arbitrary workspace access.
