---
plane: Fabric
spotultra_id: "655"
operation_id: Items_GetWarehouseSnapshot
capability: warehouse/warehouse-snapshot/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 655 — Items_GetWarehouseSnapshot

## Use this when

- You know a warehouse snapshot's ID and want to confirm its current display name or description.
- You need the SQL connection string to connect to and query a specific warehouse snapshot.
- You want to confirm which warehouse a given snapshot was taken from.
- You need to know the exact date and time a snapshot's data represents.
- You want to check the sensitivity label or tags applied to a specific warehouse snapshot.
- You need to confirm which folder a warehouse snapshot lives in within its workspace.
