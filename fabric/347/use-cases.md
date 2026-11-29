---
plane: Fabric
spotultra_id: "347"
operation_id: Items_BulkMoveItems
capability: fabric-items/bulk/move
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkMove
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 347 — Items_BulkMoveItems

## 1. Reorganizing a workspace into folders

A workspace owner decides to group related reports, semantic models, and pipelines into folders by project. Moving each project's items into its own folder in a single bulk request reorganizes the workspace without touching each item individually.

## 2. Moving a lakehouse and its dependents together

A team wants to relocate a lakehouse into a new folder, along with its SQL endpoint and any semantic models built on top of it. Bulk moving the parent lakehouse automatically carries its child items into the same destination folder.

## 3. Returning items to the workspace root

After a temporary folder structure is no longer needed, an administrator wants to move a batch of items back out of their folders to the top level of the workspace. Bulk moving the items without specifying a target folder places them at the workspace root.
