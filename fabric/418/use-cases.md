---
plane: Fabric
spotultra_id: "418"
operation_id: BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 418 — BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule

## 1. Retiring a schedule after a lineage is decommissioned

A team is decommissioning a materialized lake view lineage that's no longer needed. Rather than leaving its refresh schedule running against a lineage nobody uses, they delete the schedule by its ID once the lineage is retired. This operation is the right call because it permanently removes the schedule rather than merely disabling it.

## 2. Making room under the 20-schedule limit

A lakehouse has accumulated 20 refresh schedules over time, some from lineages that were replaced months ago, and a new schedule can't be created until the limit is cleared. An engineer identifies the stale schedules and deletes them one by one to free up room. This operation fits because it is the only way to permanently remove a schedule that's counting against the lakehouse's limit.

## 3. Undoing a schedule created with the wrong configuration

A schedule was created pointing at the wrong materialized lake view execution definition, and rather than trying to patch every field back to a correct state, the team decides it's simpler to remove it outright and create a fresh one. They delete the misconfigured schedule by its schedule ID. This operation is appropriate because it removes the incorrect schedule entirely, clearing the way for a clean replacement.
