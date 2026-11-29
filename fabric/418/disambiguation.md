---
plane: Fabric
spotultra_id: "418"
operation_id: BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 418 — BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule

## Commonly confused with

### Fabric 417 — BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule

This sibling brings a brand-new refresh schedule into existence for a lakehouse; it does not remove anything.

Choose Fabric 417 when: a materialized lake view lineage does not yet have a refresh schedule and one needs to be registered.
Choose this operation when: an existing refresh schedule is no longer wanted and needs to be removed by its schedule ID.

### Fabric 419 — BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule

This sibling changes the settings of an existing schedule — its enabled state, cadence, or time window — while leaving the schedule itself in place.

Choose Fabric 419 when: an existing schedule's cadence, enabled state, or time window needs to change, but the schedule should keep existing.
Choose this operation when: the schedule should stop existing altogether, not merely change its settings.
