---
plane: Fabric
spotultra_id: "664"
operation_id: Items_DeleteWarehouse
capability: warehouse/warehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 664 — Items_DeleteWarehouse

## Use this when

- You want to remove a warehouse that is no longer needed from a workspace.
- You need to permanently and irreversibly delete a warehouse, with no chance of recovery.
- You want to free up a warehouse's display name so a new item can reuse it.
- You're cleaning up leftover or temporary warehouses as part of workspace housekeeping.
- An automated process needs to tear down a warehouse it created earlier, such as one built for a short-lived task.
- You want to remove a warehouse but still leave the door open to recover it later, by relying on the default soft-delete behavior.
