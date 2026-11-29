---
plane: Fabric
spotultra_id: "343"
operation_id: Items_ListItems
capability: fabric-items/item/list
method: GET
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 343 — Items_ListItems

## Commonly confused with

### Fabric 344 — Items_CreateItem

Sibling 344 adds a brand-new item to a workspace (POST) rather than reading what already exists.

Choose Fabric 344 when: the person wants to bring a new item into existence in the workspace.
Choose this operation when: the person wants to see the items that already exist.

### Fabric 348 — Items_DeleteItem

Sibling 348 removes a single named item from a workspace (DELETE) rather than reading the current set of items.

Choose Fabric 348 when: the person wants a specific existing item removed.
Choose this operation when: the person wants to see what items exist, not remove any of them.

### Fabric 350 — Items_GetItem

Sibling 350 retrieves the properties of one specific item known by its ID, rather than the full or filtered set of items in a workspace.

Choose Fabric 350 when: the person already knows which item they want and needs only that one item's details.
Choose this operation when: the person wants the set of items in a workspace, not one already-identified item.

### Fabric 351 — Items_UpdateItem

Sibling 351 changes the display name or description of one existing item (PATCH) rather than reading the current set of items.

Choose Fabric 351 when: the person wants to rename or redescribe a specific item.
Choose this operation when: the person wants to see current items, not change any of them.

### Fabric 353 — Items_ListItemConnections

Sibling 353 lists the external data-source connections belonging to one specific item, not the items in a workspace.

Choose Fabric 353 when: the person wants to know what data sources a particular item connects to.
Choose this operation when: the person wants the items themselves, not the connections behind any one of them.

### Fabric 365 — Items_GetItemDefinition

Sibling 365 retrieves the full definition payload (the underlying files and parts) of one specific item, not a catalog of items.

Choose Fabric 365 when: the person needs the actual definition content of one known item.
Choose this operation when: the person wants a catalog of items and their properties, not the content inside any one of them.

### Fabric 366 — Items_Associate_Identity_(beta)

Sibling 366 associates or changes the identity assigned to one specific item (preview), rather than reading items across a workspace.

Choose Fabric 366 when: the person wants to set or change which identity a specific item runs as.
Choose this operation when: the person wants to see items — and, optionally, their current default identity — without changing anything.

### Fabric 376 — Items_MoveItem

Sibling 376 relocates one specific existing item to a different folder within the same workspace, rather than reading the current set of items.

Choose Fabric 376 when: the person wants to move an item they already have to a new folder.
Choose this operation when: the person wants to see where items currently sit, not move any of them.

### Fabric 383 — Items_UpdateItemDefinition

Sibling 383 overwrites the full definition payload of one specific item, not a catalog of items and their properties.

Choose Fabric 383 when: the person wants to replace the definition content of a specific item.
Choose this operation when: the person wants an inventory of items, not to change any item's definition.
