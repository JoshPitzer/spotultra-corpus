---
plane: Fabric
spotultra_id: "87"
operation_id: SharingLinks_BulkRemoveSharingLinks
capability: tenant-inventory-audit/admin-items/bulk-remove-sharing-links
method: POST
path: /v1/admin/items/bulkRemoveSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 87 — SharingLinks_BulkRemoveSharingLinks

## Use this when

- You're a Fabric administrator and need to revoke organization-wide sharing links from a specific, known list of Power BI reports.
- You've identified a bounded set of over-shared items — for example, from an audit — and need to remove their organization links in one bulk call.
- You need to remove sharing links of a specific type from up to 500 items at once, rather than one item at a time.
- You want to track completion of a bulk sharing-link removal that may run asynchronously, using the returned operation id.
- You need per-item confirmation of whether each item's sharing links were successfully removed or the item couldn't be found.
