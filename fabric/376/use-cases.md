---
plane: Fabric
spotultra_id: "376"
operation_id: Items_MoveItem
capability: fabric-items/item/move
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/move
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 376 — Items_MoveItem

## 1. Reorganizing a workspace by project folder

A workspace has grown cluttered, and its owner wants to group related items into per-project folders. They call this operation for each item that needs to move into its new home folder.

## 2. Moving a Lakehouse and its dependent items together

Someone wants to relocate a Lakehouse into a new folder, and its child items should follow automatically. They call this operation on the parent Lakehouse, and its children move along with it.

## 3. Returning an item to the workspace root

An item was placed in a folder that no longer makes sense for it, and someone wants it back at the top level of the workspace. They call this operation without a `targetFolderId`, which moves the item out of the folder to the workspace root.
