---
plane: Fabric
spotultra_id: "658"
operation_id: Items_CreateWarehouse
capability: warehouse/warehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 658 — Items_CreateWarehouse

## Commonly confused with

### Fabric 657 — Items_ListWarehouses

This operation lists the existing warehouses in a workspace rather than creating a new one.

Choose Fabric 657 when: you want to see the warehouses that already exist in a workspace.
Choose this operation when: you need to provision a brand-new warehouse in a workspace.

### Fabric 665 — Items_GetWarehouse

This operation retrieves one specific warehouse's properties rather than creating a new warehouse.

Choose Fabric 665 when: you already have a warehouse and want to read its current properties.
Choose this operation when: the warehouse doesn't exist yet and needs to be provisioned.

### Fabric 666 — Items_UpdateWarehouse

This operation modifies an existing warehouse rather than creating a new one.

Choose Fabric 666 when: you want to change the display name or description of a warehouse that already exists.
Choose this operation when: no warehouse with the desired properties exists yet.

### Fabric 664 — Items_DeleteWarehouse

This operation removes an existing warehouse rather than creating a new one.

Choose Fabric 664 when: you want to permanently remove a warehouse from a workspace.
Choose this operation when: you want to add a new warehouse to a workspace.

### Fabric 667 — Items_GetConnectionString

This operation returns the connection string for an existing warehouse rather than creating a new one.

Choose Fabric 667 when: you already have a warehouse and need its SQL connection string.
Choose this operation when: the warehouse you need doesn't exist yet and must be created first.
