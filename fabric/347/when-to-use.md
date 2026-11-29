---
plane: Fabric
spotultra_id: "347"
operation_id: Items_BulkMoveItems
capability: fabric-items/bulk/move
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkMove
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 347 — Items_BulkMoveItems

## Use this when

- You want to reorganize a workspace by moving several items into a specific folder at once.
- You need to move a group of related items — such as a lakehouse and its dependent items — into a new folder together.
- You're restructuring a workspace's folder layout and have up to 50 items to relocate in one request.
- You want to move a set of items back to the workspace root by not specifying a destination folder.
- You're cleaning up a workspace's organization after items were created without a consistent folder structure.
- You need the move to either fully succeed for the whole batch or not happen at all, rather than moving some items and leaving others behind.
