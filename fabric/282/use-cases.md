---
plane: Fabric
spotultra_id: "282"
operation_id: Items_UpdateEventhouse
capability: eventhouse/eventhouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 282 — Items_UpdateEventhouse

## 1. Renaming an eventhouse to match a naming convention

A workspace owner is standardizing item names across their team's Fabric workspace and needs to rename an eventhouse that was created with a placeholder name. Updating the eventhouse's display name changes the visible name without touching its data or connections.

## 2. Adding a description to clarify an eventhouse's purpose

An eventhouse was created without a description and new team members aren't sure what it's for. Updating the eventhouse to add a clear description helps anyone who encounters the item understand its purpose going forward.

## 3. Correcting a typo in an eventhouse's name

Someone notices that an eventhouse's display name has a spelling mistake shortly after it was created. Updating just the display name fixes the typo while leaving the eventhouse's ID, data, and endpoints unchanged.
