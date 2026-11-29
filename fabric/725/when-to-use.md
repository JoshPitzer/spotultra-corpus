---
plane: Fabric
spotultra_id: "725"
operation_id: RecoverableItems_ListRecoverableItems
capability: workspaces-folders/recoverable-items/list-recoverable-items
method: GET
path: /v1/workspaces/{workspaceId}/recoverableItems
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 725 — RecoverableItems_ListRecoverableItems

## Use this when

- You want to see which soft-deleted items in a workspace can still be recovered.
- You are deciding whether to recover or permanently delete a specific item.
- You want to filter recoverable items by type or by whether you personally can recover them.
