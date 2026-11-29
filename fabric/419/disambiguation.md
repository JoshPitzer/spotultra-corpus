---
plane: Fabric
spotultra_id: "419"
operation_id: BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 419 — BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule

## Commonly confused with

### Fabric 417 — BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule

This sibling brings a brand-new refresh schedule into existence for a lakehouse; it does not operate on one that already exists.

Choose Fabric 417 when: a materialized lake view lineage has no refresh schedule yet and one needs to be registered for the first time.
Choose this operation when: a refresh schedule already exists and its settings need to change.

### Fabric 418 — BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule

This sibling permanently removes an existing schedule by its schedule ID; it does not change any of its settings.

Choose Fabric 418 when: an existing schedule should stop existing altogether, not merely change its settings.
Choose this operation when: an existing schedule should keep existing but with different settings — cadence, enabled state, or time window.
