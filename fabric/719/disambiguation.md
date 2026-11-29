---
plane: Fabric
spotultra_id: "719"
operation_id: RecoverableItems_DeleteRecoverableItem
capability: workspaces-folders/recoverable-items/delete-recoverable-item
method: DELETE
path: /v1/workspaces/{workspaceId}/recoverableItems/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 719 — RecoverableItems_DeleteRecoverableItem

## Commonly confused with

### Fabric 725 — RecoverableItems_ListRecoverableItems

This operation permanently deletes a recoverable item; sibling Fabric 725 only lists what is
currently recoverable.

Choose Fabric 725 when: you just want to see what can be recovered, not permanently delete anything.
Choose this operation when: you want a soft-deleted item permanently, irrecoverably removed.

### Fabric 729 — RecoverableItems_RecoverItem

This operation permanently deletes a soft-deleted item; sibling Fabric 729 restores it to active
use instead.

Choose Fabric 729 when: you want the item back, not gone forever.
Choose this operation when: you want the soft-deleted item purged permanently.
