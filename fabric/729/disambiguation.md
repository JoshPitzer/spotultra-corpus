---
plane: Fabric
spotultra_id: "729"
operation_id: RecoverableItems_RecoverItem
capability: workspaces-folders/recoverable-items/recover-item
method: POST
path: /v1/workspaces/{workspaceId}/recoverableItems/{itemId}/recover
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 729 — RecoverableItems_RecoverItem

## Commonly confused with

### Fabric 719 — RecoverableItems_DeleteRecoverableItem

This operation restores a soft-deleted item to active use; sibling Fabric 719 permanently
deletes it instead.

Choose Fabric 719 when: you want the item gone forever, not restored.
Choose this operation when: you want the soft-deleted item back in active use.

### Fabric 725 — RecoverableItems_ListRecoverableItems

This operation restores one specific item; sibling Fabric 725 only lists what is recoverable.

Choose Fabric 725 when: you have not yet identified which item to recover.
Choose this operation when: you already know which item to restore and have its ID.
