---
plane: Fabric
spotultra_id: "416"
operation_id: BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews
capability: fabric-jobs/background-jobs/run-lakehouse-refresh-mlv
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

## Use this when

- Source data feeding a lakehouse's materialized lake views has just landed, and the view lineage needs to be recomputed right now rather than at its next scheduled time.
- A person wants to force an immediate refresh of a lakehouse's materialized lake view lineage instead of waiting for the regular schedule.
- An upstream pipeline just finished writing new data and the next step is to trigger a materialized lake view refresh so downstream consumers see current results.
- Someone is validating materialized lake view logic during development and wants to re-run the refresh on demand to see the effect of a change.
- An automated process needs to kick off a materialized lake view refresh as part of a larger orchestration, and then track that refresh as a job instance.
