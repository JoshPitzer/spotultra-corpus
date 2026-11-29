---
plane: Fabric
spotultra_id: "344"
operation_id: Items_CreateItem
capability: fabric-items/item/create
method: POST
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 344 — Items_CreateItem

## Commonly confused with

### Fabric 343 — Items_ListItems

Sibling 343 reads the items that already exist in a workspace (GET) rather than creating a new one.

Choose Fabric 343 when: the person wants to see the items already in a workspace.
Choose this operation when: the person wants a brand-new item added to the workspace.

### Fabric 348 — Items_DeleteItem

Sibling 348 removes an existing item from a workspace (DELETE) rather than adding a new one.

Choose Fabric 348 when: the person wants an existing item removed.
Choose this operation when: the person wants a new item brought into existence.

### Fabric 350 — Items_GetItem

Sibling 350 retrieves the properties of one existing item by its ID rather than creating a new item.

Choose Fabric 350 when: the person wants details of an item that already exists.
Choose this operation when: the person wants to create a new item, not read an existing one.

### Fabric 351 — Items_UpdateItem

Sibling 351 changes the display name or description of an existing item (PATCH) rather than creating a new one.

Choose Fabric 351 when: the person wants to rename or redescribe an item that already exists.
Choose this operation when: the person wants a new item created from scratch.

### Fabric 353 — Items_ListItemConnections

Sibling 353 lists the external connections of an existing item, not creating a new item.

Choose Fabric 353 when: the person wants to see what data sources an existing item connects to.
Choose this operation when: the person wants to bring a new item into existence.

### Fabric 365 — Items_GetItemDefinition

Sibling 365 retrieves the definition payload of an item that already exists, rather than creating a new one.

Choose Fabric 365 when: the person wants to read the definition content of an existing item.
Choose this operation when: the person wants to create a new item, optionally seeded with a definition.

### Fabric 366 — Items_Associate_Identity_(beta)

Sibling 366 associates or changes the identity of an existing item (preview), rather than creating a new item.

Choose Fabric 366 when: the person wants to set or change the identity of an item that already exists.
Choose this operation when: the person wants a new item created.

### Fabric 376 — Items_MoveItem

Sibling 376 relocates an existing item to a different folder, rather than creating a new item.

Choose Fabric 376 when: the person wants to move an item they already have.
Choose this operation when: the person wants a new item created, optionally directly in a chosen folder.

### Fabric 383 — Items_UpdateItemDefinition

Sibling 383 overwrites the full definition payload of an existing item, rather than creating a new item.

Choose Fabric 383 when: the person wants to replace the definition content of an item that already exists.
Choose this operation when: the person wants a new item created, optionally with an initial definition.
