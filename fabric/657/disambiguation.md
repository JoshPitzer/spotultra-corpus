---
plane: Fabric
spotultra_id: "657"
operation_id: Items_ListWarehouses
capability: warehouse/warehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 657 — Items_ListWarehouses

## Commonly confused with

### Fabric 658 — Items_CreateWarehouse

This operation creates a new warehouse rather than listing existing ones.

Choose Fabric 658 when: you need to provision a brand-new warehouse in a workspace.
Choose this operation when: you want to see the warehouses that already exist in a workspace.

### Fabric 665 — Items_GetWarehouse

This operation retrieves one specific warehouse by its ID rather than listing all warehouses in the workspace.

Choose Fabric 665 when: you already know the ID of a single warehouse and want its details.
Choose this operation when: you don't have a specific warehouse ID yet, or you want to see all warehouses in the workspace at once.

### Fabric 666 — Items_UpdateWarehouse

This operation modifies an existing warehouse's properties rather than listing them.

Choose Fabric 666 when: you need to change a warehouse's display name or description.
Choose this operation when: you only want to view the warehouses in a workspace without changing anything.

### Fabric 664 — Items_DeleteWarehouse

This operation removes an existing warehouse rather than listing them.

Choose Fabric 664 when: you want to permanently remove a warehouse from a workspace.
Choose this operation when: you want to see what warehouses exist, not remove any of them.

### Fabric 667 — Items_GetConnectionString

This operation returns the SQL connection string for one warehouse rather than the list of warehouses.

Choose Fabric 667 when: you already have a specific warehouse and need its SQL connection string to connect a client or tool.
Choose this operation when: you need to discover which warehouses exist in the workspace in the first place.
