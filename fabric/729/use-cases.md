---
plane: Fabric
spotultra_id: "729"
operation_id: RecoverableItems_RecoverItem
capability: workspaces-folders/recoverable-items/recover-item
method: POST
path: /v1/workspaces/{workspaceId}/recoverableItems/{itemId}/recover
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 729 — RecoverableItems_RecoverItem

## 1. Restoring an accidentally deleted item

A user who accidentally deleted a notebook finds it in the recoverable items list and recovers
it, along with any child items it had, back to active use in the workspace.
