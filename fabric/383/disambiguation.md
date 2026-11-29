---
plane: Fabric
spotultra_id: "383"
operation_id: Items_UpdateItemDefinition
capability: fabric-items/item/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 383 — Items_UpdateItemDefinition

## Commonly confused with

### Fabric 343 — Items_ListItems

Sibling 343 reads a catalog of items and their properties, not the content of one item's definition.

Choose Fabric 343 when: the person wants an inventory of items, not to change any item's definition.
Choose this operation when: the person wants to replace one specific item's underlying content.

### Fabric 344 — Items_CreateItem

Sibling 344 creates a brand-new item, optionally with an initial definition, rather than replacing an existing item's definition.

Choose Fabric 344 when: the person wants a new item created.
Choose this operation when: the person wants to replace the definition content of an item that already exists.

### Fabric 348 — Items_DeleteItem

Sibling 348 removes an item (DELETE) rather than replacing its content.

Choose Fabric 348 when: the person wants the item removed entirely.
Choose this operation when: the person wants to keep the item but replace its content.

### Fabric 350 — Items_GetItem

Sibling 350 reads an item's summary properties, not its full definition content, and does not change anything.

Choose Fabric 350 when: the person only wants to view the item's summary properties.
Choose this operation when: the person wants to overwrite the item's definition content.

### Fabric 351 — Items_UpdateItem

Sibling 351 changes only an item's display name or description (PATCH), not its underlying content.

Choose Fabric 351 when: the person wants to change only the item's name or description.
Choose this operation when: the person wants to replace the item's underlying definition content.

### Fabric 353 — Items_ListItemConnections

Sibling 353 lists the item's external data-source connections, not its definition content.

Choose Fabric 353 when: the person wants to see what data sources the item connects to.
Choose this operation when: the person wants to replace the item's underlying content.

### Fabric 365 — Items_GetItemDefinition

Sibling 365 retrieves the item's current definition content rather than replacing it.

Choose Fabric 365 when: the person wants to read the item's current definition, for example to back it up.
Choose this operation when: the person wants to overwrite the item's definition with new content.

### Fabric 366 — Items_Associate_Identity_(beta)

Sibling 366 changes which identity is associated with an item (preview), not its underlying content.

Choose Fabric 366 when: the person wants to set or change the item's associated identity.
Choose this operation when: the person wants to replace the item's definition content.

### Fabric 376 — Items_MoveItem

Sibling 376 relocates an item to a different folder within the same workspace, not its definition content.

Choose Fabric 376 when: the person wants to move the item to a new folder.
Choose this operation when: the person wants to replace the item's underlying definition content.
