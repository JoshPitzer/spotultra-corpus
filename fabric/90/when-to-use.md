---
plane: Fabric
spotultra_id: "90"
operation_id: SharingLinks_RemoveAllSharingLinks
capability: tenant-inventory-audit/admin-items/remove-all-sharing-links
method: POST
path: /v1/admin/items/removeAllSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 90 — SharingLinks_RemoveAllSharingLinks

## Use this when

- You're a Fabric administrator and need to strip organization-wide sharing links from every Power BI report in the tenant in one action.
- You're enforcing a new tenant-wide sharing policy and need a blanket removal of organization links rather than tracking down individual items.
- You don't have — or don't need — a specific list of items; the goal is simply every item in the tenant with this sharing link type.
- You want to track a tenant-wide sharing-link removal job to completion using the returned operation id.
