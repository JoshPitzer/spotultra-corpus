---
plane: Fabric
spotultra_id: "653"
operation_id: Items_CreateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 653 — Items_CreateWarehouseSnapshot

## Commonly confused with

### Fabric 652 — Items_ListWarehouseSnapshots

Lists the existing warehouse snapshots rather than creating a new one.

Choose Fabric 652 when: you want to see which snapshots already exist in a workspace.
Choose this operation when: you want to capture a brand-new snapshot of a warehouse.

### Fabric 655 — Items_GetWarehouseSnapshot

Retrieves one specific existing snapshot rather than creating a new one.

Choose Fabric 655 when: you already have a snapshot and want to read its details.
Choose this operation when: no snapshot exists yet for the point in time you need, and you want to create one.

### Fabric 656 — Items_UpdateWarehouseSnapshot

Modifies an existing snapshot rather than creating a new one.

Choose Fabric 656 when: you want to rename or edit a snapshot that already exists.
Choose this operation when: you need an entirely new snapshot rather than a change to an existing one.

### Fabric 654 — Items_DeleteWarehouseSnapshot

Removes an existing snapshot rather than creating a new one.

Choose Fabric 654 when: you want an existing snapshot gone.
Choose this operation when: you want to add a new snapshot to the workspace.
