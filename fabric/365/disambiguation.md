---
plane: Fabric
spotultra_id: "365"
operation_id: Items_GetItemDefinition
capability: fabric-items/item/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 365 — Items_GetItemDefinition

## Commonly confused with

### Fabric 343 — Items_ListItems

Sibling 343 lists the items in a workspace with their summary properties, not the full definition content of one item.

Choose Fabric 343 when: the person wants a catalog of items, not any one item's definition content.
Choose this operation when: the person needs the actual definition payload of one specific item.

### Fabric 344 — Items_CreateItem

Sibling 344 creates a brand-new item (POST), not the definition of an existing one.

Choose Fabric 344 when: the person wants a new item created.
Choose this operation when: the person wants the definition content of an item that already exists.

### Fabric 348 — Items_DeleteItem

Sibling 348 removes an item (DELETE) rather than retrieving its definition.

Choose Fabric 348 when: the person wants the item removed.
Choose this operation when: the person wants to read the item's definition, perhaps before deleting it.

### Fabric 350 — Items_GetItem

Sibling 350 returns an item's summary properties (name, type, folder), not its underlying definition content.

Choose Fabric 350 when: the person wants the item's summary properties.
Choose this operation when: the person wants the item's actual definition files.

### Fabric 351 — Items_UpdateItem

Sibling 351 changes an item's display name or description (PATCH), not its definition content.

Choose Fabric 351 when: the person wants to rename or redescribe the item.
Choose this operation when: the person wants to retrieve the item's definition content.

### Fabric 353 — Items_ListItemConnections

Sibling 353 lists the item's external data-source connections, not its definition content.

Choose Fabric 353 when: the person wants to see what data sources the item connects to.
Choose this operation when: the person wants the item's own definition files.

### Fabric 366 — Items_Associate_Identity_(beta)

Sibling 366 changes which identity is associated with an item (preview), not its definition content.

Choose Fabric 366 when: the person wants to set or change the item's associated identity.
Choose this operation when: the person wants to retrieve the item's definition payload.

### Fabric 376 — Items_MoveItem

Sibling 376 relocates an item to a different folder, not its definition content.

Choose Fabric 376 when: the person wants to move the item.
Choose this operation when: the person wants to read the item's definition content.

### Fabric 383 — Items_UpdateItemDefinition

Sibling 383 overwrites the item's full definition payload rather than retrieving it.

Choose Fabric 383 when: the person wants to replace the item's definition content.
Choose this operation when: the person wants to read the item's current definition content.
