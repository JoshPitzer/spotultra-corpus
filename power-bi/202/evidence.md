---
plane: PowerBI
spotultra_id: "202"
operation_id: Reports_CloneReportInGroup
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 202 — Reports_CloneReportInGroup

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "202"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Clones the specified report from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone"]["post"].summary`)
If the dataset for a cloned report resides in two different workspaces or in My workspace, then a shared dataset will be created in the report's workspace. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone"]["post"].description`)
When cloned, reports with a live connection will lose that connection and instead have a direct binding to the target dataset. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone"]["post"].description`)
This API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone"]["post"].description`)
Required Scope: Content.Create. (`paths["/v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/clone-report-in-group

Permissions: the user must have Write permission on the specified report, and Build permission on the target dataset if the `targetModelId` parameter is used.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone`.
Request body (`CloneReportRequest`): `name` (required, the new report name), `targetModelId` (optional, the target associated dataset ID; if omitted the clone keeps the source report's dataset), `targetWorkspaceId` (optional; an empty GUID indicates My workspace; if omitted the clone stays in the same workspace as the source report).
Response: `200 OK` with a `Report` object.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a paginated report was cloned with `name` alone. The
call answered 200 with `reportType` `PaginatedReport`, and the copy's RDL was the original's byte
for byte.
