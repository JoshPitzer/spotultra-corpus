---
plane: Fabric
spotultra_id: "419"
operation_id: BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 419 — BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule

## Use this when

- You want to pause an existing materialized lake view refresh schedule by turning it off, without deleting it.
- You want to re-enable a schedule that had been turned off, once refreshes should resume.
- You need to change how often an existing schedule refreshes — for example moving from a daily cadence to a shorter interval.
- You want to shift an existing schedule's start date, end date, or time zone without recreating it from scratch.
- You need an existing schedule to point at a different materialized lake view execution definition than the one it was created with.
- You're adjusting a schedule's timing to better fit when source data actually changes, and the schedule already exists.
