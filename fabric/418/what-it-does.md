---
plane: Fabric
spotultra_id: "418"
operation_id: BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 418 — BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule

## Operation

DELETE `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Removes an existing Materialized Lake Views refresh schedule from a lakehouse. The caller identifies the workspace, the lakehouse, and the specific schedule by its `scheduleId`; once deleted, that schedule no longer triggers refreshes.

The operation performs a permanent removal — it takes no request body and, once it completes, the schedule identified by `scheduleId` is gone.

## What it returns or changes

The named schedule is removed from the lakehouse; it will no longer trigger materialized lake view refreshes. A successful call returns `200 OK` with no response body. No other tenant state changes.

## Who can call it and at what scope

Effects are scoped to the single schedule within the single lakehouse identified by `workspaceId` and `lakehouseId`, not tenant-wide. The caller needs the Lakehouse.ReadWrite.All or Item.ReadWrite.All delegated scope. Supported identities: user, service principal, and managed identity are all supported.

## Limitations

A `429` response includes a `Retry-After` header. Documented error codes include `InsufficientPrivileges` and `ItemNotFound` (returned when the requested item ID is not found).
