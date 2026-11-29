---
plane: Fabric
spotultra_id: "420"
operation_id: BackgroundJobs_RunOnDemandTableMaintenance
capability: fabric-jobs/background-jobs/run-lakehouse-table-maintenance
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/tableMaintenance/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 420 — BackgroundJobs_RunOnDemandTableMaintenance

## 1. Speeding up a slow Delta table after heavy streaming writes

A team's IoT ingestion pipeline has been writing to a Lakehouse table in small batches for weeks, and analysts now notice queries against it have gotten noticeably slower. Rather than wait for the next scheduled maintenance window, an engineer triggers table maintenance on demand with optimization enabled to compact the small files into larger ones and restore read performance immediately.

## 2. Reclaiming storage from a table with frequent deletes

A compliance process regularly deletes rows from a Lakehouse table to honor data-retention requests, and those deletes are tracked as Delta deletion vectors rather than physically removed. An administrator runs table maintenance with the deletion-vector purge option so the underlying files are rewritten and the deleted rows are physically removed, reclaiming storage.

## 3. Enabling faster filtered queries with Z-Order and V-Order

A data engineer knows that most downstream queries on a large fact table filter by a specific date and customer column. They call this operation with optimize settings that enable V-Order and specify those columns for Z-Ordering, so subsequent reads skip more files and run faster, and follow up with a vacuum using a custom retention period to clean up old file versions once the reorganization is confirmed safe.
