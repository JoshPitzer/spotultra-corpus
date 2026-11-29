---
plane: Fabric
spotultra_id: "376"
operation_id: Items_MoveItem
capability: fabric-items/item/move
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/move
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 376 — Items_MoveItem

## Commonly confused with

### Fabric 343 — Items_ListItems

Sibling 343 reads where items currently sit in a workspace, not moving any of them.

Choose Fabric 343 when: the person wants to see the current folder placement of items.
Choose this operation when: the person wants to change an item's folder.

### Fabric 344 — Items_CreateItem

Sibling 344 creates a brand-new item, optionally directly into a chosen folder, rather than relocating an existing one.

Choose Fabric 344 when: the person wants a new item created, possibly already in the right folder.
Choose this operation when: the person wants to move an item that already exists.

### Fabric 348 — Items_DeleteItem

Sibling 348 removes an item (DELETE) rather than relocating it.

Choose Fabric 348 when: the person wants the item gone entirely.
Choose this operation when: the person wants to keep the item, just in a different folder.

### Fabric 350 — Items_GetItem

Sibling 350 reads an item's current folder and other properties, rather than changing its folder.

Choose Fabric 350 when: the person wants to check where an item currently is.
Choose this operation when: the person wants to change where the item is.

### Fabric 351 — Items_UpdateItem

Sibling 351 changes an item's display name or description (PATCH), not its folder location.

Choose Fabric 351 when: the person wants to rename or redescribe the item.
Choose this operation when: the person wants to move the item to a different folder.

### Fabric 353 — Items_ListItemConnections

Sibling 353 lists the item's external data-source connections, not its folder location.

Choose Fabric 353 when: the person wants to see what data sources the item connects to.
Choose this operation when: the person wants to move the item to a new folder.

### Fabric 365 — Items_GetItemDefinition

Sibling 365 retrieves the item's full definition payload, not its folder location.

Choose Fabric 365 when: the person wants the item's underlying definition content.
Choose this operation when: the person wants to relocate the item within the workspace.

### Fabric 366 — Items_Associate_Identity_(beta)

Sibling 366 changes which identity is associated with an item (preview), not its folder location.

Choose Fabric 366 when: the person wants to set or change the item's associated identity.
Choose this operation when: the person wants to move the item to a different folder.

### Fabric 383 — Items_UpdateItemDefinition

Sibling 383 overwrites the item's full definition payload, not its folder location.

Choose Fabric 383 when: the person wants to replace the item's underlying content.
Choose this operation when: the person wants to move the item to a different folder within the same workspace.
