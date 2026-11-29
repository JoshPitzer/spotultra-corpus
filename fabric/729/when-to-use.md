---
plane: Fabric
spotultra_id: "729"
operation_id: RecoverableItems_RecoverItem
capability: workspaces-folders/recoverable-items/recover-item
method: POST
path: /v1/workspaces/{workspaceId}/recoverableItems/{itemId}/recover
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 729 — RecoverableItems_RecoverItem

## Use this when

- You want to restore a soft-deleted item, and any of its child items, back to active use.
- You already know the item's ID from the recoverable-items list.
- You accept that a partial failure can leave some descendants still soft-deleted.
