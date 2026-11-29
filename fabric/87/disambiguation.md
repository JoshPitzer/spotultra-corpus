---
plane: Fabric
spotultra_id: "87"
operation_id: SharingLinks_BulkRemoveSharingLinks
capability: tenant-inventory-audit/admin-items/bulk-remove-sharing-links
method: POST
path: /v1/admin/items/bulkRemoveSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 87 — SharingLinks_BulkRemoveSharingLinks

## Commonly confused with

### Fabric 85 — Items_ListItems

This operation lists items tenant-wide rather than removing their sharing links.

Choose Fabric 85 when: the goal is to enumerate items across the tenant, for example to first identify which items need their sharing links removed.
Choose this operation when: the set of items to act on is already known and the goal is removing their organization sharing links.

### Fabric 90 — SharingLinks_RemoveAllSharingLinks

This operation removes organization sharing links from every Fabric item in the tenant, with no item list in the request, rather than from a caller-specified set of items.

Choose Fabric 90 when: the goal is a blanket removal of a sharing link type across the entire tenant, not limited to particular items.
Choose this operation when: the goal is to remove sharing links from a specific, bounded list of items (up to 500 per request) rather than every item in the tenant.

### Fabric 349 — Items_GetItem

This operation retrieves one item's properties rather than removing its sharing links.

Choose Fabric 349 when: the need is to read an item's details, not to change its sharing links.
Choose this operation when: the need is to delete organization sharing links from a specific set of items.
