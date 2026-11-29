---
plane: Fabric
spotultra_id: "849"
operation_id: Items_UpdateWarehouseDefinition
capability: warehouse/warehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 849 — Items_UpdateWarehouseDefinition

## Commonly confused with

### Fabric 848 — Items_GetWarehouseDefinition

fabric/848 reads the current definition without changing it.

Choose Fabric 848 when: you need to export or inspect the definition.

### Fabric 666 — Items_UpdateWarehouse

fabric/666 changes only the warehouse's name or description.

Choose Fabric 666 when: you only need to rename or re-describe the warehouse.

### Fabric 383 — Items_UpdateItemDefinition

fabric/383 replaces any item's definition generically; this operation is the warehouse-specific version.

Choose Fabric 383 when: you are updating the definition of an item of another type.

### Fabric 827 — Items_BulkImportItemDefinitions

fabric/827 imports definitions for many items into a workspace at once.

Choose Fabric 827 when: you are deploying many items, not one warehouse.
