---
plane: Fabric
spotultra_id: "848"
operation_id: Items_GetWarehouseDefinition
capability: warehouse/warehouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 848 — Items_GetWarehouseDefinition

## Use this when

- I want to export a warehouse's schema as a SQL project for source control.
- I need a `dacpac` of a warehouse for deployment tooling.
- I want to copy a warehouse's structure to another warehouse.
- I want to compare warehouse definitions between environments.
