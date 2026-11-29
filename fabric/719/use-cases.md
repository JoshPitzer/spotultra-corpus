---
plane: Fabric
spotultra_id: "719"
operation_id: RecoverableItems_DeleteRecoverableItem
capability: workspaces-folders/recoverable-items/delete-recoverable-item
method: DELETE
path: /v1/workspaces/{workspaceId}/recoverableItems/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 719 — RecoverableItems_DeleteRecoverableItem

## 1. Purging a soft-deleted item before its retention expires

A workspace administrator permanently deletes a specific soft-deleted item ahead of its
automatic retention expiration, to ensure it is gone immediately rather than waiting.
