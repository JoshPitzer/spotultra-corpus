---
plane: Fabric
spotultra_id: "351"
operation_id: Items_UpdateItem
capability: fabric-items/item/update
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 351 — Items_UpdateItem

## Commonly confused with

### Fabric 343 — Items_ListItems

Sibling 343 reads the set of items in a workspace rather than changing any one item's properties.

Choose Fabric 343 when: the person wants to see which items exist, not change one.
Choose this operation when: the person wants to rename or redescribe a specific item they already have.

### Fabric 344 — Items_CreateItem

Sibling 344 creates a brand-new item (POST) rather than changing an existing one's properties.

Choose Fabric 344 when: the person wants a new item added.
Choose this operation when: the person wants to change the name or description of an item that already exists.

### Fabric 348 — Items_DeleteItem

Sibling 348 removes an item (DELETE) rather than updating its properties.

Choose Fabric 348 when: the person wants the item gone entirely.
Choose this operation when: the person wants to keep the item but change its name or description.

### Fabric 350 — Items_GetItem

Sibling 350 only reads an item's current properties (GET) rather than changing them.

Choose Fabric 350 when: the person only wants to see the item's current name or description.
Choose this operation when: the person wants to change the item's name or description.

### Fabric 353 — Items_ListItemConnections

Sibling 353 lists the external connections of an item rather than changing the item's own display name or description.

Choose Fabric 353 when: the person wants to know what data sources the item connects to.
Choose this operation when: the person wants to rename or redescribe the item itself.

### Fabric 365 — Items_GetItemDefinition

Sibling 365 retrieves the item's full definition payload rather than changing its display name or description.

Choose Fabric 365 when: the person wants to read the item's underlying definition content.
Choose this operation when: the person wants to change the item's name or description, not its content.

### Fabric 366 — Items_Associate_Identity_(beta)

Sibling 366 changes which identity is associated with an item (preview), rather than changing its name or description.

Choose Fabric 366 when: the person wants to set or change the item's associated identity.
Choose this operation when: the person wants to change the item's display name or description.

### Fabric 376 — Items_MoveItem

Sibling 376 relocates an item to a different folder, rather than changing its name or description.

Choose Fabric 376 when: the person wants to move the item to a different folder.
Choose this operation when: the person wants to change the item's name or description, not its location.

### Fabric 383 — Items_UpdateItemDefinition

Sibling 383 overwrites the item's full definition payload (its content), rather than its display name or description.

Choose Fabric 383 when: the person wants to replace the item's underlying content.
Choose this operation when: the person wants to change only the item's name or description.
