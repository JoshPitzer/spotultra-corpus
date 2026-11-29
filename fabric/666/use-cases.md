---
plane: Fabric
spotultra_id: "666"
operation_id: Items_UpdateWarehouse
capability: warehouse/warehouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 666 — Items_UpdateWarehouse

## 1. Renaming a warehouse after a team reorganization

A team's warehouse was named after an old project, and following a reorganization the team wants its name to match the new project name. Updating the warehouse changes its `displayName` without needing to recreate it or move any data.

## 2. Documenting a warehouse's purpose in its description

An administrator notices a warehouse has no description and wants to record what data it holds and who owns it so future users understand its purpose. Updating the warehouse's description field records that context directly on the item.

## 3. Correcting a typo in a warehouse's display name

Someone notices a warehouse was created with a misspelled name and wants to fix it without disrupting anything connected to the warehouse. Updating the warehouse's display name corrects the typo while leaving the warehouse's ID, connection string, and data untouched.
