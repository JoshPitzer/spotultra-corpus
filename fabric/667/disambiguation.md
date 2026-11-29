---
plane: Fabric
spotultra_id: "667"
operation_id: Items_GetConnectionString
capability: warehouse/warehouse/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 667 — Items_GetConnectionString

## Commonly confused with

### Fabric 657 — Items_ListWarehouses

Lists all warehouses in a workspace rather than returning one warehouse's connection string.

Choose Fabric 657 when: you want to see or enumerate every warehouse that exists in a workspace.
Choose this operation when: you already know which warehouse you need, and want the SQL connection string for it.

### Fabric 658 — Items_CreateWarehouse

Creates a new warehouse rather than returning a connection string for an existing one.

Choose Fabric 658 when: you need to provision a brand-new warehouse in a workspace.
Choose this operation when: the warehouse already exists and you just need to connect to it.

### Fabric 665 — Items_GetWarehouse

Returns the warehouse's general properties rather than its SQL connection string specifically.

Choose Fabric 665 when: you want the warehouse's display name, description, or other general properties.
Choose this operation when: you specifically need the SQL connection string to connect a client to the warehouse.

### Fabric 666 — Items_UpdateWarehouse

Modifies the warehouse's properties rather than returning its connection string.

Choose Fabric 666 when: you want to rename or otherwise edit a warehouse.
Choose this operation when: you want to read the connection string, not change anything about the warehouse.

### Fabric 664 — Items_DeleteWarehouse

Removes the warehouse rather than returning its connection string.

Choose Fabric 664 when: you want the warehouse gone.
Choose this operation when: you want to connect to the warehouse, not remove it.
