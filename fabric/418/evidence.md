---
plane: Fabric
spotultra_id: "418"
operation_id: BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 418 — BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule

## Spec source

`tools/sources/authoring/lakehouse/actions/materialized-lake-view-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "418"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/materialized-lake-view-schedules.json` (spec record)

"Delete an existing Refresh MaterializedLakeViews schedule for a lakehouse." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}"]["delete"].summary`)
Required Delegated Scopes: "Lakehouse.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}"]["delete"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/authorized-access-for-principal-reference.md

"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use."

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/background-jobs/delete-refresh-materialized-lake-views-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}`.
URI parameters: `workspaceId`, `lakehouseId`, and `scheduleId` (the lakehouse schedule ID), all required path parameters.
Responses: `200 OK` on success, with no response body; `429 Too Many Requests` once the service rate limit has been exceeded, with a `Retry-After` header; other status codes carry `InsufficientPrivileges` (the caller lacks the permissions needed to access the item) or `ItemNotFound` (no item matches the requested ID).
The sample request shows a DELETE against a schedule identified by its `scheduleId`, returning status 200 with no body.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}"].delete in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
