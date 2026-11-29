---
plane: Fabric
spotultra_id: "848"
operation_id: Items_GetWarehouseDefinition
capability: warehouse/warehouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 848 — Items_GetWarehouseDefinition

## Commonly confused with

### Fabric 849 — Items_UpdateWarehouseDefinition

fabric/849 writes a new definition to the warehouse; this operation reads it.

Choose Fabric 849 when: you need to change the warehouse definition.

### Fabric 365 — Items_GetItemDefinition

fabric/365 gets the definition of any item generically; this operation is the warehouse-specific version with a `dacpac` or `sqlproj` choice.

Choose Fabric 365 when: you are reading the definition of an item of another type.

### Fabric 665 — Items_GetWarehouse

fabric/665 returns the warehouse item's properties, not its definition.

Choose Fabric 665 when: you need the warehouse's name, ids or other properties.

### Fabric 826 — Items_BulkExportItemDefinitions

fabric/826 exports the definitions of many items in a workspace at once.

Choose Fabric 826 when: you want definitions for many items, not one warehouse.
