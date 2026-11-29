---
plane: Fabric
spotultra_id: "418"
operation_id: BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 418 — BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule

## Use this when

- You no longer want a materialized lake view refresh schedule to run and need it removed entirely, not just paused.
- A lakehouse has reached its maximum of 20 schedulers and an old, unused schedule needs to be cleared out to make room for a new one.
- A materialized lake view lineage is being decommissioned or replaced, and its refresh schedule should be removed along with it.
- A schedule was created by mistake, against the wrong execution definition or with the wrong cadence, and needs to be taken out entirely rather than corrected.
- You're cleaning up leftover automation schedules as part of retiring a lakehouse or migrating its materialized lake views elsewhere.
