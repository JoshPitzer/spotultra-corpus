---
plane: Fabric
spotultra_id: "849"
operation_id: Items_UpdateWarehouseDefinition
capability: warehouse/warehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 849 — Items_UpdateWarehouseDefinition

## 1. Deploying from source control

A pipeline encodes the SQL project files from the repository as parts and calls this operation on the target warehouse. On 202 it polls fabric/91 until the update completes.

## 2. Syncing test with development

An engineer exports the development warehouse with fabric/848 and sends the same parts to the test warehouse with this operation. Objects that only the test warehouse has stay there.

## 3. Updating metadata too

A release includes a changed `.platform` file. The pipeline calls this operation with `updateMetadata` true so the warehouse's metadata is updated along with its definition.
