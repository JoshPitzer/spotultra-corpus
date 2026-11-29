---
plane: Fabric
spotultra_id: "417"
operation_id: BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 417 — BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule

## Operation

POST `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a new recurring schedule that refreshes Materialized Lake Views lineage in a specified lakehouse. Instead of triggering a refresh manually each time, this operation registers a schedule so refreshes happen on their own going forward, on a Cron, Daily, Weekly, or Monthly cadence.

The caller supplies whether the schedule starts enabled or disabled, the schedule's configuration (its type, start and end date/time, and time zone, plus type-specific fields such as a Cron interval or Daily/Weekly/Monthly time slots), and optionally the execution data identifying which materialized lake view execution definition the schedule refreshes. On success, Fabric creates the schedule and returns its identity and settings, along with a `Location` header pointing at the new schedule.

## What it returns or changes

On success (201 Created), the lakehouse gains a new refresh schedule, and the response body returns the created `LakehouseRefreshMaterializedLakeViewsSchedule`: its `id`, `enabled` state, `createdDateTime`, the `configuration` that was set, the `executionData` naming the materialized lake view execution definition, and the `owner` (the identity that created it). The `Location` response header gives the URL of the new schedule.

## Who can call it and at what scope

Effects are scoped to the single lakehouse identified by `workspaceId` and `lakehouseId`, not tenant-wide — the new schedule belongs only to that lakehouse. The caller needs (Lakehouse.Execute.All or Item.Execute.All) and (Lakehouse.ReadWrite.All or Item.ReadWrite.All) delegated scopes. Supported identities: user, service principal, and managed identity are all supported.

## Limitations

A lakehouse can hold a maximum of 20 schedulers. A materialized lake view lineage supports only one active refresh schedule at a time. A `429` response includes a `Retry-After` header. Documented error codes include `InsufficientPrivileges`, `ItemNotFound`, and `ScheduleExceedsLimit` (returned when the number of created schedules for the item exceeds the limit).
