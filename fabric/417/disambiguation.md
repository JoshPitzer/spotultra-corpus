---
plane: Fabric
spotultra_id: "417"
operation_id: BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 417 — BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule

## Commonly confused with

### Fabric 418 — BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule

This sibling removes an existing refresh schedule identified by its schedule ID; it does not create anything.

Choose Fabric 418 when: an existing materialized lake view refresh schedule is no longer wanted and needs to be removed.
Choose this operation when: no schedule exists yet for the lineage and a new refresh schedule needs to be registered.

### Fabric 419 — BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule

This sibling changes the settings of an already-existing schedule identified by its schedule ID, such as its enabled state, cadence, or time window; it does not bring a schedule into existence.

Choose Fabric 419 when: a schedule already exists and its cadence, enabled state, or time window needs to change.
Choose this operation when: the lineage does not yet have the schedule it needs, and a brand-new one must be registered.
