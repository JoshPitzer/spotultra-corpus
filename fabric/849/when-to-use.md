---
plane: Fabric
spotultra_id: "849"
operation_id: Items_UpdateWarehouseDefinition
capability: warehouse/warehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 849 — Items_UpdateWarehouseDefinition

## Use this when

- I want to deploy a warehouse definition kept in source control.
- I want to apply one warehouse's structure to another warehouse.
- I want to update a warehouse's metadata from a `.platform` file at the same time as its definition.
- I am automating warehouse changes as part of a release.
