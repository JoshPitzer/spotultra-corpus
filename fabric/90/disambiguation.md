---
plane: Fabric
spotultra_id: "90"
operation_id: SharingLinks_RemoveAllSharingLinks
capability: tenant-inventory-audit/admin-items/remove-all-sharing-links
method: POST
path: /v1/admin/items/removeAllSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 90 — SharingLinks_RemoveAllSharingLinks

## Commonly confused with

### Fabric 85 — Items_ListItems

This operation lists items tenant-wide rather than removing their sharing links.

Choose Fabric 85 when: the goal is to see which items exist in the tenant, for example before deciding whether a blanket sharing-link removal is warranted.
Choose this operation when: the decision is already made to remove a sharing link type from every item tenant-wide.

### Fabric 87 — SharingLinks_BulkRemoveSharingLinks

This operation removes sharing links only from a specific, caller-supplied list of up to 500 items, rather than from every item in the tenant.

Choose Fabric 87 when: the items needing sharing-link removal are already known and identified by id.
Choose this operation when: the goal is to remove a sharing link type from every Fabric item in the tenant, with no item list required.

### Fabric 349 — Items_GetItem

This operation retrieves one item's properties rather than removing its sharing links.

Choose Fabric 349 when: the need is to read a single item's details.
Choose this operation when: the need is to remove a sharing link type from every item in the tenant.
