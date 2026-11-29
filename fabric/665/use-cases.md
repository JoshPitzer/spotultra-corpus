---
plane: Fabric
spotultra_id: "665"
operation_id: Items_GetWarehouse
capability: warehouse/warehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 665 — Items_GetWarehouse

## 1. Confirming a warehouse's details before running a process against it

An automation script is about to run a data load against a specific warehouse and wants to confirm the warehouse still exists and check its current display name and collation type before proceeding. Getting the warehouse by ID returns exactly that detail in one call.

## 2. Checking when a warehouse was last updated

A data steward wants to know how recently a particular warehouse's metadata changed as part of a change-tracking review. Getting the warehouse returns its `lastUpdatedTime` and `createdDate`, answering the question directly.

## 3. Looking up a warehouse's description and sensitivity label

A compliance reviewer has a warehouse ID from an audit log and needs to see that warehouse's description and any sensitivity label applied to it. Getting the warehouse by ID returns those properties without needing to list every warehouse in the workspace.
