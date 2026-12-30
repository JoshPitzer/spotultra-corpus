---
plane: PowerBI
spotultra_id: "276"
operation_id: Reports_CloneReport
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 276 — Reports_CloneReport

## Spec source

`tools/sources/authoring/reports/actions/report-lineage.json` — the operation located by `"x-spotultra-spotultra-id": "276"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/report-lineage.json` (spec record)

Clones the specified report from My workspace. (`paths["/v1.0/myorg/reports/{reportId}/Clone"]["post"].summary`)
If the dataset for a cloned report resides in two different workspaces or in My workspace, then a shared dataset will be created in the report's workspace. (`paths["/v1.0/myorg/reports/{reportId}/Clone"]["post"].description`)
When cloned, reports with a live connection will lose that connection and instead have a direct binding to the target dataset. (`paths["/v1.0/myorg/reports/{reportId}/Clone"]["post"].description`)
Required Scope: Content.Create. (`paths["/v1.0/myorg/reports/{reportId}/Clone"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/reports/clone-report

Permissions: the user must have Write permission on the specified report, and Build permission on the target dataset if the `targetModelId` parameter is used. No service principal profile support is mentioned for this My-workspace variant.
Interface: `POST https://api.powerbi.com/v1.0/myorg/reports/{reportId}/Clone`.
Request body (`CloneReportRequest`): `name` (required, the new report name), `targetModelId` (optional, the target associated dataset ID; if omitted the clone keeps the source report's dataset), `targetWorkspaceId` (optional; an empty GUID indicates My workspace; if omitted the clone stays in My workspace alongside the source report).
Response: `200 OK` with a `Report` object.

## Observed write scope

An independent actual request through this individual route succeeded against an accessible named-workspace resource, with separate group ownership checks and a fresh state readback. The scope guidance reflects that write-specific evidence. It does not infer write access from related GET behavior or establish arbitrary workspace access.

## Paginated reports

On 2026-12-28 (UTC), in a development tenant, a paginated report of a named workspace was cloned
with `name` and `targetWorkspaceId`. The call answered 200 with `reportType` `PaginatedReport`, and
the copy had the original's description and data source.
