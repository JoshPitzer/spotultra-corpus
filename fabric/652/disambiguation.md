---
plane: Fabric
spotultra_id: "652"
operation_id: Items_ListWarehouseSnapshots
capability: warehouse/warehouse-snapshot/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 652 — Items_ListWarehouseSnapshots

## Commonly confused with

### Fabric 653 — Items_CreateWarehouseSnapshot

Creates a new warehouse snapshot rather than listing existing ones.

Choose Fabric 653 when: you want to take a new point-in-time snapshot of a warehouse.
Choose this operation when: you want to see the snapshots that already exist in a workspace.

### Fabric 655 — Items_GetWarehouseSnapshot

Retrieves one specific warehouse snapshot rather than listing all snapshots.

Choose Fabric 655 when: you already know which snapshot you want and need its details.
Choose this operation when: you want to browse or enumerate all the snapshots in a workspace.

### Fabric 656 — Items_UpdateWarehouseSnapshot

Modifies an existing warehouse snapshot rather than listing them.

Choose Fabric 656 when: you want to rename or otherwise edit an existing snapshot.
Choose this operation when: you're looking for which snapshots exist, not changing one.

### Fabric 654 — Items_DeleteWarehouseSnapshot

Removes an existing warehouse snapshot rather than listing them.

Choose Fabric 654 when: you want a specific snapshot gone.
Choose this operation when: you want to see what snapshots exist before deciding what to do with them.
