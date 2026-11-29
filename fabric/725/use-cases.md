---
plane: Fabric
spotultra_id: "725"
operation_id: RecoverableItems_ListRecoverableItems
capability: workspaces-folders/recoverable-items/list-recoverable-items
method: GET
path: /v1/workspaces/{workspaceId}/recoverableItems
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 725 — RecoverableItems_ListRecoverableItems

## 1. Finding a soft-deleted item to restore

After realizing an item was deleted by mistake, a user lists the workspace's recoverable items
to find it and confirm its retention expiration before recovering it.

## 2. Reviewing what is scheduled to expire soon

A workspace administrator lists recoverable items, optionally filtered by `type`, to see which
soft-deleted items are nearing their retention expiration date.
