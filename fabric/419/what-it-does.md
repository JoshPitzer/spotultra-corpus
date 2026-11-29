---
plane: Fabric
spotultra_id: "419"
operation_id: BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 419 — BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule

## Operation

PATCH `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Changes the settings of a Materialized Lake Views refresh schedule that already exists in a lakehouse, identified by its `scheduleId`. The caller supplies the full replacement `enabled` state and `configuration` (schedule type — Cron, Daily, Weekly, or Monthly — along with its start and end date/time, time zone, and type-specific timing fields), and optionally new `executionData` naming the materialized lake view execution definition the schedule refreshes.

It operates on a schedule that must already exist; it does not create one.

## What it returns or changes

The named schedule's enabled state, cadence configuration, and (optionally) its execution data are changed in place. A successful call returns `200 OK` with the updated `LakehouseRefreshMaterializedLakeViewsSchedule`: its `id`, `enabled` state, `createdDateTime`, `configuration`, `executionData`, and `owner`.

## Who can call it and at what scope

Effects are scoped to the single schedule within the single lakehouse identified by `workspaceId` and `lakehouseId`, not tenant-wide. The caller needs (Lakehouse.Execute.All or Item.Execute.All) and (Lakehouse.ReadWrite.All or Item.ReadWrite.All) delegated scopes. Supported identities: user, service principal, and managed identity are all supported.

## Limitations

A `429` response includes a `Retry-After` header. Documented error codes include `InsufficientPrivileges` and `ItemNotFound` (returned when the requested item ID is not found).
