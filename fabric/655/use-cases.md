---
plane: Fabric
spotultra_id: "655"
operation_id: Items_GetWarehouseSnapshot
capability: warehouse/warehouse-snapshot/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 655 — Items_GetWarehouseSnapshot

## 1. Getting the connection string to query a snapshot

An analyst wants to connect a reporting tool to a specific warehouse snapshot instead of the live warehouse. Retrieving the snapshot by its ID returns the `connectionString`, the SQL endpoint used to connect and run queries against the frozen point-in-time data.

## 2. Confirming what point in time a snapshot represents

Before relying on a snapshot for a historical comparison, someone needs to confirm exactly what date and time its data reflects. Fetching the snapshot by ID returns `snapshotDateTime`, settling the question before the snapshot is used.

## 3. Verifying which warehouse a snapshot was taken from

An administrator reviewing workspace items wants to confirm that a particular warehouse snapshot belongs to the expected parent warehouse. Looking up the snapshot by its ID returns `parentWarehouseId`, confirming the lineage between the snapshot and its source warehouse.
