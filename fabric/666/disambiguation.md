---
plane: Fabric
spotultra_id: "666"
operation_id: Items_UpdateWarehouse
capability: warehouse/warehouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 666 — Items_UpdateWarehouse

## Commonly confused with

### Fabric 657 — Items_ListWarehouses

This operation lists all warehouses rather than modifying one.

Choose Fabric 657 when: you want to see the warehouses that exist in a workspace.
Choose this operation when: you already have a specific warehouse and want to change its name or description.

### Fabric 658 — Items_CreateWarehouse

This operation creates a new warehouse rather than modifying an existing one.

Choose Fabric 658 when: the warehouse you need doesn't exist yet.
Choose this operation when: the warehouse already exists and you want to change its properties.

### Fabric 665 — Items_GetWarehouse

This operation reads the warehouse's current properties rather than changing them.

Choose Fabric 665 when: you only want to view the warehouse's current name, description, or other properties.
Choose this operation when: you want to change the warehouse's display name or description.

### Fabric 664 — Items_DeleteWarehouse

This operation removes the warehouse entirely rather than modifying its properties.

Choose Fabric 664 when: you want to permanently remove the warehouse.
Choose this operation when: you want to keep the warehouse but change its name or description.

### Fabric 667 — Items_GetConnectionString

This operation returns the connection string rather than changing the warehouse's properties.

Choose Fabric 667 when: you need the SQL connection string to connect to the warehouse.
Choose this operation when: you want to rename the warehouse or update its description.
