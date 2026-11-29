---
plane: Fabric
spotultra_id: "464"
operation_id: Mirroring_GetTablesMirroringStatus
capability: mirroring/mirrored-database/get-tables-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 464 — Mirroring_GetTablesMirroringStatus

## Use this when

- I want to see which individual tables in a mirrored database are still snapshotting versus already replicating.
- I need to check how many rows or bytes have been processed for a specific table's mirroring.
- I'm troubleshooting why one table's data looks stale while the rest of the mirrored database looks current.
- I want to find out if a specific table's mirroring has failed and why.
- I need the last sync time and latency for one or more tables in a mirrored database.
- I'm auditing per-table replication progress across a mirrored database with many source tables.
