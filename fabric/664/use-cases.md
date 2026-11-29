---
plane: Fabric
spotultra_id: "664"
operation_id: Items_DeleteWarehouse
capability: warehouse/warehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 664 — Items_DeleteWarehouse

## 1. Retiring a finished project's warehouse

A team wrapped up a data project and no longer needs the warehouse that backed it. Rather than let it sit idle and consume workspace space, they remove it from the workspace. This operation is the right call because it directly removes the warehouse item by ID.

## 2. Permanently wiping a warehouse that held sensitive test data

A warehouse was used to hold sensitive sample data during a short-lived test and must not be recoverable afterward. The caller sets `hardDelete=true` so the warehouse is permanently and irreversibly deleted rather than merely soft-deleted, satisfying the requirement that no trace remain recoverable.

## 3. Automated cleanup of temporary warehouses

An automation pipeline provisions a warehouse for each run of a job and needs to remove it once the run finishes, so unused warehouses don't accumulate in the workspace. The pipeline calls this operation with the workspace and warehouse IDs it recorded at creation time to tear the warehouse down.
