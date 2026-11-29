---
plane: Fabric
spotultra_id: "353"
operation_id: Items_ListItemConnections
capability: fabric-items/item/list-connections
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/connections
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 353 — Items_ListItemConnections

## Commonly confused with

### PowerBI 211 — Reports_GetDatasourcesInGroup

PowerBI 211 returns the data sources of one paginated report (an RDL report, item type `PaginatedReport`) in a workspace. Fabric answered this operation with HTTP 400 `OperationNotSupportedForItem` for a paginated report, so the item's type decides between the two.

Choose PowerBI 211 when: the item is a paginated report and the person wants the data sources it uses; give the workspace ID as `groupId` and the report ID as `reportId`.
Choose this operation when: the item is of another type and the person wants the connections it is bound to.

### Fabric 343 — Items_ListItems

Sibling 343 lists the items in a workspace, not the connections behind one specific item.

Choose Fabric 343 when: the person wants the items themselves, not what they connect to.
Choose this operation when: the person wants the external connections of one specific item.

### Fabric 344 — Items_CreateItem

Sibling 344 creates a brand-new item (POST), not connection details for an existing item.

Choose Fabric 344 when: the person wants a new item added.
Choose this operation when: the person wants to see the connections of an item that already exists.

### Fabric 348 — Items_DeleteItem

Sibling 348 removes an item (DELETE) rather than reading its connections.

Choose Fabric 348 when: the person wants the item removed.
Choose this operation when: the person wants to see what the item connects to, without changing it.

### Fabric 350 — Items_GetItem

Sibling 350 returns an item's own properties (name, type, folder), not the external connections it uses.

Choose Fabric 350 when: the person wants the item's own properties.
Choose this operation when: the person wants the data-source connections the item relies on.

### Fabric 351 — Items_UpdateItem

Sibling 351 changes an item's display name or description (PATCH), not its connections.

Choose Fabric 351 when: the person wants to rename or redescribe the item.
Choose this operation when: the person wants to see the item's external connections.

### Fabric 365 — Items_GetItemDefinition

Sibling 365 retrieves the item's full definition payload, not the list of connections it uses.

Choose Fabric 365 when: the person wants the item's underlying definition content.
Choose this operation when: the person wants the external connections the item is attached to.

### Fabric 366 — Items_Associate_Identity_(beta)

Sibling 366 changes which identity is associated with an item (preview), not its connections.

Choose Fabric 366 when: the person wants to set or change the item's associated identity.
Choose this operation when: the person wants to see the item's external data-source connections.

### Fabric 376 — Items_MoveItem

Sibling 376 relocates an item to a different folder, not its connections.

Choose Fabric 376 when: the person wants to move the item.
Choose this operation when: the person wants to see the item's connections, not move the item.

### Fabric 383 — Items_UpdateItemDefinition

Sibling 383 overwrites the item's full definition payload, not its list of external connections.

Choose Fabric 383 when: the person wants to replace the item's underlying content.
Choose this operation when: the person wants to see what data sources the item connects to.
