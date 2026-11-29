---
plane: Fabric
spotultra_id: "419"
operation_id: BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 419 — BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule

## Spec source

`tools/sources/authoring/lakehouse/actions/materialized-lake-view-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "419"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/materialized-lake-view-schedules.json` (spec record)

"Update an existing Refresh MaterializedLakeViews schedule for a lakehouse." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}"]["patch"].summary`)
Required Delegated Scopes: "(Lakehouse.Execute.All or Item.Execute.All) and (Lakehouse.ReadWrite.All or Item.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}"]["patch"].description`)
Request body: `enabled` (boolean, required) — "Whether this schedule is enabled. True - Enabled, False - Disabled." (`definitions["job_scheduling.BaseScheduleRequest"].properties.enabled.description`); `configuration` (ScheduleConfig, required) — the schedule's time/weekday data, of type Cron, Daily, Weekly, or Monthly; `executionData` (RefreshMaterializedLakeViewsExecutionData, optional).

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/authorized-access-for-principal-reference.md

"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use."

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/background-jobs/update-refresh-materialized-lake-views-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: "PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}"
URI parameters: `workspaceId`, `lakehouseId`, and `scheduleId` (the lakehouse schedule ID), all required path parameters.
Responses: `200 OK` when the request completes, returning the updated `LakehouseRefreshMaterializedLakeViewsSchedule`. `429 Too Many Requests` when the rate limit has been exceeded, with a `Retry-After` header. Other status codes: `InsufficientPrivileges` (the caller's permissions do not allow access to the item) and `ItemNotFound` (no item exists with the requested item ID).
The request is a PATCH against a schedule identified by `scheduleId`, whose body requires the boolean `enabled` and a `configuration` object (required string `type`, `startDateTime`, `endDateTime` and `localTimeZoneId`, plus the members its `type` requires, such as `interval`, `times`, `weekdays` or `recurrence`), returning status 200 with the updated schedule body.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
