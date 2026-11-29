---
plane: Fabric
spotultra_id: "725"
operation_id: RecoverableItems_ListRecoverableItems
capability: workspaces-folders/recoverable-items/list-recoverable-items
method: GET
path: /v1/workspaces/{workspaceId}/recoverableItems
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 725 — RecoverableItems_ListRecoverableItems

## Commonly confused with

### Fabric 719 — RecoverableItems_DeleteRecoverableItem

This operation lists what can currently be recovered; sibling Fabric 719 permanently deletes one
instead.

Choose Fabric 719 when: you have decided to purge an item permanently.
Choose this operation when: you want to see what is currently recoverable before deciding.

### Fabric 729 — RecoverableItems_RecoverItem

This operation only lists recoverable items; sibling Fabric 729 actually restores one.

Choose Fabric 729 when: you have already identified the item and want to restore it.
Choose this operation when: you are browsing what is currently recoverable.
