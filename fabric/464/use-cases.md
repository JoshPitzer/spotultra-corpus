---
plane: Fabric
spotultra_id: "464"
operation_id: Mirroring_GetTablesMirroringStatus
capability: mirroring/mirrored-database/get-tables-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 464 — Mirroring_GetTablesMirroringStatus

## 1. Finding which table is holding up initial replication

A mirrored database's overall status shows it's still initializing, and a caller wants to know which specific tables are still snapshotting versus already replicating. Checking the tables' mirroring status lists each table's individual state.

## 2. Diagnosing a table-specific replication failure

One table in an otherwise healthy mirrored database is showing stale data. Checking the per-table status surfaces that table's `status` as `Failed` along with its table-level `error`.

## 3. Confirming replication throughput for a large table

A large source table was recently added to mirroring, and a caller wants to confirm it's making progress. Checking its entry in the tables' mirroring status shows `processedRows`, `processedBytes`, and `lastSyncDateTime`.
