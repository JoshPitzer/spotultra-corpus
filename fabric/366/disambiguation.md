---
plane: Fabric
spotultra_id: "366"
operation_id: Items_Associate_Identity_(beta)
capability: fabric-items/item/associate-identity
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/identities/default/assign?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 366 — Items_Associate_Identity_(beta)

## Commonly confused with

### Fabric 343 — Items_ListItems

Sibling 343 reads the items in a workspace, optionally including their current default identity, rather than assigning a new one.

Choose Fabric 343 when: the person wants to see items and their current default identities, without changing anything.
Choose this operation when: the person wants to set or change the identity associated with one specific item.

### Fabric 344 — Items_CreateItem

Sibling 344 creates a brand-new item (POST) rather than assigning an identity to an existing one.

Choose Fabric 344 when: the person wants a new item created.
Choose this operation when: the person wants to change the associated identity of an item that already exists.

### Fabric 348 — Items_DeleteItem

Sibling 348 removes an item (DELETE) rather than assigning it an identity.

Choose Fabric 348 when: the person wants the item removed entirely.
Choose this operation when: the person wants to keep the item but change its associated identity.

### Fabric 350 — Items_GetItem

Sibling 350 reads a single item's properties, optionally its current default identity, rather than assigning a new one.

Choose Fabric 350 when: the person wants to view the item's current associated identity, without changing it.
Choose this operation when: the person wants to set or change that identity.

### Fabric 351 — Items_UpdateItem

Sibling 351 changes an item's display name or description (PATCH), not its associated identity.

Choose Fabric 351 when: the person wants to rename or redescribe the item.
Choose this operation when: the person wants to change the item's associated identity.

### Fabric 353 — Items_ListItemConnections

Sibling 353 lists the item's external data-source connections, not its associated identity.

Choose Fabric 353 when: the person wants to see what data sources the item connects to.
Choose this operation when: the person wants to set or change the identity behind the item.

### Fabric 365 — Items_GetItemDefinition

Sibling 365 retrieves the item's full definition payload, not its associated identity.

Choose Fabric 365 when: the person wants the item's underlying definition content.
Choose this operation when: the person wants to change the identity associated with the item.

### Fabric 376 — Items_MoveItem

Sibling 376 relocates an item to a different folder, not its associated identity.

Choose Fabric 376 when: the person wants to move the item to a new folder.
Choose this operation when: the person wants to change the item's associated identity.

### Fabric 383 — Items_UpdateItemDefinition

Sibling 383 overwrites the item's full definition payload, not its associated identity.

Choose Fabric 383 when: the person wants to replace the item's underlying content.
Choose this operation when: the person wants to change which identity the item runs as.
