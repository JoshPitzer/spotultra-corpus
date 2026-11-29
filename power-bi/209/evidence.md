---
plane: PowerBI
spotultra_id: "209"
operation_id: Reports_RebindReportInGroup
capability: reports/report-lineage/rebind
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 209 — Reports_RebindReportInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "209"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Rebinds the specified report from the specified workspace to the specified dataset. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind"]["post"].summary`)
If the specified dataset resides in a different workspace than the report or in My workspace, then a shared dataset will be created in the report's workspace. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind"]["post"].description`)
On rebind, reports with a live connection will lose that connection and instead have a direct binding to the target dataset. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind"]["post"].description`)
Required Scope: Report.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind"]["post"].description`)
Limitations: paginated reports are not supported. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/rebind-report-in-group

Permissions: the user must have Write permission on the specified report and Build permission on the target dataset; this API call can be called by a service principal profile.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/Rebind`.
Request body (`RebindReportRequest`): `datasetId` (required, the new dataset for the rebound report; if the dataset resides in a different workspace than the report, a shared dataset will be created in the report's workspace).
Response: `200 OK` with no body.
