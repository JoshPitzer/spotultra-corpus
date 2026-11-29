---
plane: Fabric
spotultra_id: "349"
operation_id: Items_GetItem
capability: tenant-inventory-audit/admin-items/get
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 349 — Items_GetItem

## Commonly confused with

### Fabric 85 — Items_ListItems

This operation lists all items tenant-wide rather than retrieving one item by id.

Choose Fabric 85 when: the specific item id isn't known yet, or the goal is a broad tenant-wide inventory.
Choose this operation when: the workspace id and item id are already known and only that one item's properties are needed.

### Fabric 87 — SharingLinks_BulkRemoveSharingLinks

This operation removes sharing links from items rather than reading one item's properties.

Choose Fabric 87 when: the goal is to delete organization sharing links from a known set of items.
Choose this operation when: the goal is to read one item's properties, not to change its sharing links.

### Fabric 90 — SharingLinks_RemoveAllSharingLinks

This operation removes all sharing links from every item in the tenant rather than reading one item's properties.

Choose Fabric 90 when: the goal is a tenant-wide removal of a sharing link type.
Choose this operation when: the goal is to read one specific item's properties.
