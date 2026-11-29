---
plane: Fabric
spotultra_id: "348"
operation_id: Items_DeleteItem
capability: fabric-items/item/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 348 — Items_DeleteItem

## Use this when

- Someone wants to remove a specific item from a workspace because it's no longer needed.
- Someone wants an item soft-deleted so it can potentially be recovered later, rather than erased outright.
- Someone, as a workspace admin, wants an item permanently and irreversibly removed, bypassing recovery.
- Someone is cleaning up test or leftover items from a workspace as part of routine maintenance.
- Someone is decommissioning a project and needs to remove its items one by one.
