---
plane: Fabric
spotultra_id: "348"
operation_id: Items_DeleteItem
capability: fabric-items/item/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 348 — Items_DeleteItem

## Commonly confused with

### Fabric 343 — Items_ListItems

Sibling 343 reads the items that exist in a workspace (GET) rather than removing one.

Choose Fabric 343 when: the person wants to see which items exist before deciding what to remove.
Choose this operation when: the person already knows which item to delete.

### Fabric 344 — Items_CreateItem

Sibling 344 adds a brand-new item to a workspace (POST) rather than removing an existing one.

Choose Fabric 344 when: the person wants a new item added.
Choose this operation when: the person wants an existing item removed.

### Fabric 350 — Items_GetItem

Sibling 350 retrieves the properties of a single item without changing it, rather than deleting it.

Choose Fabric 350 when: the person wants to check an item's details, not remove it.
Choose this operation when: the person wants that item deleted.

### Fabric 351 — Items_UpdateItem

Sibling 351 changes an existing item's display name or description (PATCH) rather than removing the item.

Choose Fabric 351 when: the person wants to rename or redescribe an item, keeping it.
Choose this operation when: the person wants the item removed entirely.

### Fabric 353 — Items_ListItemConnections

Sibling 353 lists the external connections of an item rather than deleting the item.

Choose Fabric 353 when: the person wants to see what an item connects to before acting on it.
Choose this operation when: the person wants the item itself removed.

### Fabric 365 — Items_GetItemDefinition

Sibling 365 retrieves the definition payload of an item rather than deleting it.

Choose Fabric 365 when: the person wants to read an item's definition content, perhaps to back it up before deletion.
Choose this operation when: the person is ready to remove the item.

### Fabric 366 — Items_Associate_Identity_(beta)

Sibling 366 associates or changes the identity assigned to an item (preview) rather than deleting it.

Choose Fabric 366 when: the person wants to change which identity an item runs as, keeping the item.
Choose this operation when: the person wants the item removed.

### Fabric 376 — Items_MoveItem

Sibling 376 relocates an existing item to a different folder rather than removing it.

Choose Fabric 376 when: the person wants to keep the item but move it elsewhere.
Choose this operation when: the person wants the item gone, not relocated.

### Fabric 383 — Items_UpdateItemDefinition

Sibling 383 overwrites the full definition payload of an item rather than removing the item.

Choose Fabric 383 when: the person wants to replace an item's content while keeping the item.
Choose this operation when: the person wants the item deleted outright.
