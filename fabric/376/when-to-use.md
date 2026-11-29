---
plane: Fabric
spotultra_id: "376"
operation_id: Items_MoveItem
capability: fabric-items/item/move
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/move
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 376 — Items_MoveItem

## Use this when

- Someone wants to reorganize a workspace by moving an item into a different folder.
- Someone wants to move an item, along with its child items, out of a folder and back to the workspace root.
- Someone is tidying up a workspace's folder structure and needs to relocate items without recreating them.
- Someone wants to group related items together in one folder for easier navigation.
