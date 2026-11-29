---
plane: Fabric
spotultra_id: "347"
operation_id: Items_BulkMoveItems
capability: fabric-items/bulk/move
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkMove
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 347 — Items_BulkMoveItems

## Commonly confused with

### Fabric 345 — Items_Bulk_Export_Item_Definitions_(beta)

This id relocates existing items to a different folder within the same workspace without touching their definitions (POST); the sibling extracts the underlying content of items' definitions out of a workspace, a beta long-running operation (POST).

Choose Fabric 345 when: the situation is extracting the underlying definitions of items, not changing their location.
Choose this operation when: the situation is reorganizing where items sit within a workspace's folder structure.

### Fabric 346 — Items_Bulk_Import_Item_Definitions_(beta)

This id moves already-existing items between folders without changing their content (POST); the sibling creates or updates items from supplied definition content, a beta long-running operation (POST).

Choose Fabric 346 when: the situation is bringing new or updated item content into the workspace.
Choose this operation when: the situation is reorganizing where already-existing items sit within a workspace's folder structure.
