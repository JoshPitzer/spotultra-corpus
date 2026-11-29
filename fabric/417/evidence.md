---
plane: Fabric
spotultra_id: "417"
operation_id: BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 417 — BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule

## Spec source

`tools/sources/authoring/lakehouse/actions/materialized-lake-view-schedules.json` — the operation located by `"x-spotultra-spotultra-id": "417"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/materialized-lake-view-schedules.json` (spec record)

"Create a new Refresh MaterializedLakeViews schedule for a lakehouse." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"]["post"].summary`)
Required Delegated Scopes: "(Lakehouse.Execute.All or Item.Execute.All) and (Lakehouse.ReadWrite.All or Item.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"]["post"].description`)
Limitations: "A lakehouse can create maximum 20 schedulers." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"]["post"].description`) and "Materialized Lake View supports only one active refresh schedule per lineage." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"]["post"].description`)
Request body `enabled`: "Whether this schedule is enabled. True - Enabled, False - Disabled." (`definitions["job_scheduling.BaseScheduleRequest"].properties.enabled.description`)
Common error code: "InsufficientPrivileges - The caller does not have sufficient permissions to access the item" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"]["post"].responses.default.description`)
Common error code: "ItemNotFound - Requested item id not found" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"]["post"].responses.default.description`)
Common error code: "ScheduleExceedsLimit - The number of created schedules for the item exceeds the limit." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"]["post"].responses.default.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/authorized-access-for-principal-reference.md

"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use."

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/background-jobs/create-refresh-materialized-lake-views-schedule

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: "POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"
Request body: `enabled` (boolean, required) turns the schedule on or off; `configuration` (ScheduleConfig, required) says when the schedule fires, as a Cron, Daily, Weekly or Monthly type with that type's times or weekdays; `executionData` (RefreshMaterializedLakeViewsExecutionData, optional) — carries the `mlvExecutionDefinitionId`.
Responses: `201` means the schedule was created; it comes with a `Location` header holding the new schedule's URL and a `LakehouseRefreshMaterializedLakeViewsSchedule` body. `429` means the rate limit was hit and includes a `Retry-After` header. Other statuses use the error codes `InsufficientPrivileges`, `ItemNotFound` and `ScheduleExceedsLimit`.
The created `LakehouseRefreshMaterializedLakeViewsSchedule` includes `id`, `enabled`, `createdDateTime`, `configuration`, `executionData`, and `owner`, which identifies whoever most recently created or changed the schedule.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.
