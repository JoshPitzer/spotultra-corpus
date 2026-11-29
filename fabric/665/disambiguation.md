---
plane: Fabric
spotultra_id: "665"
operation_id: Items_GetWarehouse
capability: warehouse/warehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 665 — Items_GetWarehouse

## Commonly confused with

### Fabric 657 — Items_ListWarehouses

This operation lists all warehouses in a workspace rather than retrieving one by id.

Choose Fabric 657 when: you don't yet know which warehouse you need, or you want to see all of them.
Choose this operation when: you already have a specific warehouse ID and want its details.

### Fabric 658 — Items_CreateWarehouse

This operation creates a new warehouse rather than retrieving an existing one.

Choose Fabric 658 when: the warehouse you need doesn't exist yet.
Choose this operation when: the warehouse already exists and you want to read its properties.

### Fabric 666 — Items_UpdateWarehouse

This operation modifies the warehouse's properties rather than just reading them.

Choose Fabric 666 when: you need to change the warehouse's display name or description.
Choose this operation when: you only want to view the warehouse's current properties without changing them.

### Fabric 664 — Items_DeleteWarehouse

This operation removes the warehouse rather than reading its properties.

Choose Fabric 664 when: you want to permanently remove the warehouse.
Choose this operation when: you want to read the warehouse's details, not remove it.

### Fabric 667 — Items_GetConnectionString

This operation returns the SQL connection string specifically, not the warehouse's general properties.

Choose Fabric 667 when: you specifically need the SQL connection string to connect a client or tool to the warehouse.
Choose this operation when: you want the warehouse's general properties, such as its name, description, or collation type.
