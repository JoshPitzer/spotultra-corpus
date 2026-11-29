---
plane: Fabric
spotultra_id: "419"
operation_id: BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 419 — BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule

## 1. Pausing refreshes during a source system migration

A team is migrating the upstream system that feeds a lakehouse's materialized lake views and wants refreshes to stop temporarily so they don't run against half-migrated data. They update the existing schedule's `enabled` field to false, leaving the rest of its configuration intact for when it's turned back on. This operation is the right call because it changes the schedule's state without deleting the schedule itself.

## 2. Tightening the refresh interval as data velocity increases

A lakehouse's source data now changes more frequently than when the schedule was first set up, so the existing daily schedule is too slow. An engineer updates the schedule's configuration to a shorter Cron interval, keeping the same schedule ID. This operation fits because it modifies the existing schedule's cadence in place rather than requiring a new one to be created and the old one removed.

## 3. Re-pointing a schedule at a different execution definition

After restructuring a lakehouse's materialized lake view lineage, the existing refresh schedule needs to target a different `mlvExecutionDefinitionId` than the one it was originally created with. The team updates the schedule's `executionData` to reference the new definition while keeping its timing configuration unchanged. This operation is appropriate because it lets the execution target change without disturbing the schedule's identity or cadence.
