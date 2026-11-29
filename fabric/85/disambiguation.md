---
plane: Fabric
spotultra_id: "85"
operation_id: Items_ListItems
capability: tenant-inventory-audit/admin-items/list
method: GET
path: /v1/admin/items
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 85 — Items_ListItems

## Commonly confused with

### Fabric 87 — SharingLinks_BulkRemoveSharingLinks

This operation removes specific organization sharing links from a caller-supplied list of Fabric items rather than listing items.

Choose Fabric 87 when: the goal is to delete organization-wide sharing links from a known, bounded set of items.
Choose this operation when: the goal is to enumerate items across the tenant, not to modify their sharing links.

### Fabric 90 — SharingLinks_RemoveAllSharingLinks

This operation removes every organization sharing link across all Fabric items in the tenant rather than listing items.

Choose Fabric 90 when: the goal is to strip organization sharing links tenant-wide as a bulk cleanup action.
Choose this operation when: the goal is to enumerate items, not to remove any sharing links.

### Fabric 349 — Items_GetItem

This operation retrieves the properties of one specific item identified by workspace id and item id, rather than listing items across the tenant.

Choose Fabric 349 when: the item's id (and its workspace id) is already known and only that one item's details are needed.
Choose this operation when: the item id isn't known yet, or the goal is a broad tenant-wide inventory rather than a single item's details.
