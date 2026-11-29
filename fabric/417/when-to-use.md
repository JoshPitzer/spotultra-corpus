---
plane: Fabric
spotultra_id: "417"
operation_id: BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 417 — BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule

## Use this when

- You want materialized lake views in a lakehouse to refresh automatically on a recurring cadence instead of someone triggering each refresh by hand.
- You need a new refresh to run daily, weekly, monthly, or on a repeating time interval, and want that pattern set up once so it keeps running.
- You're setting up a lakehouse's materialized lake view lineage for the first time and want its refresh on a schedule from the start.
- You want the schedule to start disabled and only take effect later, or to run within a defined start and end window in a specific time zone.
- You want a specific materialized lake view execution definition refreshed on its own schedule, separate from other lineages in the same lakehouse.
- You're automating lakehouse maintenance through a service principal or managed identity and need to register the refresh cadence programmatically rather than through the portal.
