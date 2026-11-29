---
plane: Fabric
spotultra_id: "719"
operation_id: RecoverableItems_DeleteRecoverableItem
capability: workspaces-folders/recoverable-items/delete-recoverable-item
method: DELETE
path: /v1/workspaces/{workspaceId}/recoverableItems/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 719 — RecoverableItems_DeleteRecoverableItem

## Use this when

- You want a soft-deleted item purged immediately rather than waiting for retention to expire.
- You are certain the item should never be recovered.
