---
plane: Fabric
spotultra_id: "848"
operation_id: Items_GetWarehouseDefinition
capability: warehouse/warehouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 848 — Items_GetWarehouseDefinition

## 1. Putting a warehouse in source control

An engineer finds the warehouse with fabric/657 and calls this operation without `format`, getting `sqlproj` parts. If it returns 202, they poll fabric/91 and read the result with fabric/92, then commit the decoded files.

## 2. Producing a dacpac

A release pipeline calls this operation with `format` `dacpac` and hands the decoded package to its deployment step.

## 3. Copying structure between warehouses

A team exports a development warehouse with this operation and applies the same parts to a test warehouse with fabric/849.
