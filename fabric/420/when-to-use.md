---
plane: Fabric
spotultra_id: "420"
operation_id: BackgroundJobs_RunOnDemandTableMaintenance
capability: fabric-jobs/background-jobs/run-lakehouse-table-maintenance
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

## Use this when

- A Lakehouse Delta table has accumulated many small files from frequent writes and reads have gotten slower, and it needs compaction now instead of waiting for a scheduled job.
- A table should be re-organized with V-Order so downstream Power BI or SQL analytics endpoint queries read it faster.
- Specific columns need to be Z-Ordered so queries that filter on those columns skip more files.
- Old, unreferenced Delta file versions need to be cleaned up to reclaim storage, optionally with a custom retention period instead of the default seven days.
- A table that has had many row-level deletes needs its deletion-vector files purged so deleted rows are physically removed and storage is reclaimed.
- Table maintenance needs to run programmatically — from a script, pipeline, or automation — right now, rather than through the Fabric portal's Maintenance menu.
