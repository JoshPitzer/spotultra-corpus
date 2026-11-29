---
plane: Fabric
spotultra_id: "665"
operation_id: Items_GetWarehouse
capability: warehouse/warehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 665 — Items_GetWarehouse

## Use this when

- You already know a warehouse's ID and want to see its current details.
- You need to confirm a warehouse's display name, description, or collation type before taking further action on it.
- You want to check when a warehouse was created or when it was last updated.
- You're verifying that a warehouse still exists and is reachable before running a downstream process against it.
- You need the properties of one particular warehouse without pulling back every warehouse in the workspace.
- You want to check what sensitivity label or default identity is set on a specific warehouse.
