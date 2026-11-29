---
plane: Fabric
spotultra_id: "664"
operation_id: Items_DeleteWarehouse
capability: warehouse/warehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 664 — Items_DeleteWarehouse

## Commonly confused with

### Fabric 657 — Items_ListWarehouses

Lists all warehouses in a workspace rather than removing one.

Choose Fabric 657 when: you want to see or enumerate every warehouse that exists in a workspace.
Choose this operation when: you already know which single warehouse to remove and want it gone.

### Fabric 658 — Items_CreateWarehouse

Creates a new warehouse rather than removing an existing one.

Choose Fabric 658 when: you need to provision a brand-new warehouse in a workspace.
Choose this operation when: you want to get rid of a warehouse that already exists.

### Fabric 665 — Items_GetWarehouse

Reads the warehouse's properties rather than removing it.

Choose Fabric 665 when: you want to look up or confirm a warehouse's details without changing anything.
Choose this operation when: you want the warehouse itself gone, not just its details returned.

### Fabric 666 — Items_UpdateWarehouse

Modifies the warehouse's properties rather than removing it entirely.

Choose Fabric 666 when: you want to rename or otherwise edit a warehouse while keeping it in place.
Choose this operation when: you want the warehouse removed rather than edited.

### Fabric 667 — Items_GetConnectionString

Returns the connection string rather than removing the warehouse.

Choose Fabric 667 when: you need the SQL connection string to connect a client or tool to the warehouse.
Choose this operation when: you want to delete the warehouse rather than connect to it.
