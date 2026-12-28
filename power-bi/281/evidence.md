---
plane: PowerBI
spotultra_id: "281"
operation_id: Reports_RebindReport
capability: reports/report-lineage/rebind
method: POST
path: /v1.0/myorg/reports/{reportId}/Rebind
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 281 — Reports_RebindReport

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "281"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Rebinds the specified report from My workspace to the specified dataset. (`paths["/v1.0/myorg/reports/{reportId}/Rebind"]["post"].summary`)
If the specified dataset resides in a different workspace than the report, then a shared dataset will be created in My workspace. (`paths["/v1.0/myorg/reports/{reportId}/Rebind"]["post"].description`)
On rebind, reports with a live connection will lose that connection and instead have a direct binding to the target dataset. (`paths["/v1.0/myorg/reports/{reportId}/Rebind"]["post"].description`)
Required Scope: Report.ReadWrite.All. (`paths["/v1.0/myorg/reports/{reportId}/Rebind"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/rebind-report

Permissions: the user must have Write permission on the specified report and Build permission on the target dataset. No service principal profile support is mentioned, and no limitations section is stated, for this My-workspace variant.
Interface: `POST https://api.powerbi.com/v1.0/myorg/reports/{reportId}/Rebind`.
Request body (`RebindReportRequest`): `datasetId` (required, the new dataset for the rebound report; if the dataset resides in a different workspace than the report, a shared dataset will be created in the report's workspace).
Response: `200 OK` with no body.

## Paginated reports

On 2026-12-28 (UTC), in a development tenant, PowerBI 209, the same change in a named workspace,
refused a paginated report with 400 `PowerBIOperationNotSupported`, as its spec record states. This
operation was sent once for a paginated report of a named workspace and answered 404
`PowerBIEntityNotFound`. It was not sent for one in My workspace.
