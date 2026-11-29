---
plane: Fabric
spotultra_id: "350"
operation_id: Items_GetItem
capability: fabric-items/item/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 350 — Items_GetItem

## Commonly confused with

### Fabric 343 — Items_ListItems

Sibling 343 returns the set of items in a workspace, not the properties of one already-known item.

Choose Fabric 343 when: the person doesn't yet know which item they want and needs to see the set of items in a workspace.
Choose this operation when: the person already knows the specific item's ID and wants only that item's properties.

### Fabric 344 — Items_CreateItem

Sibling 344 creates a brand-new item (POST) rather than reading an existing one.

Choose Fabric 344 when: the person wants a new item added to the workspace.
Choose this operation when: the person wants to read the properties of an item that already exists.

### Fabric 348 — Items_DeleteItem

Sibling 348 removes an item (DELETE) rather than reading its properties.

Choose Fabric 348 when: the person wants the item removed.
Choose this operation when: the person wants to check the item's current properties without changing anything.

### Fabric 351 — Items_UpdateItem

Sibling 351 changes an item's display name or description (PATCH) rather than only reading its properties.

Choose Fabric 351 when: the person wants to change the item's name or description.
Choose this operation when: the person only wants to see the item's current properties.

### Fabric 353 — Items_ListItemConnections

Sibling 353 returns the external data-source connections of an item, not the item's own properties.

Choose Fabric 353 when: the person wants to know what data sources the item connects to.
Choose this operation when: the person wants the item's own properties — name, type, folder, identity.

### Fabric 365 — Items_GetItemDefinition

Sibling 365 retrieves the item's full definition payload (its underlying files), not its summary properties.

Choose Fabric 365 when: the person needs the actual definition content of the item.
Choose this operation when: the person wants the item's summary properties, not its definition content.

### Fabric 366 — Items_Associate_Identity_(beta)

Sibling 366 changes which identity is associated with an item (preview), rather than reading the item.

Choose Fabric 366 when: the person wants to set or change the item's associated identity.
Choose this operation when: the person wants to view the item's current properties, including its default identity, without changing anything.

### Fabric 376 — Items_MoveItem

Sibling 376 relocates an item to a different folder, rather than reading its properties.

Choose Fabric 376 when: the person wants to move the item elsewhere.
Choose this operation when: the person wants to check the item's current folder and other properties without moving it.

### Fabric 383 — Items_UpdateItemDefinition

Sibling 383 overwrites the item's full definition payload, rather than reading its properties.

Choose Fabric 383 when: the person wants to replace the item's definition content.
Choose this operation when: the person only wants to view the item's summary properties.
