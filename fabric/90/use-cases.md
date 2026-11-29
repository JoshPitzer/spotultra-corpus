---
plane: Fabric
spotultra_id: "90"
operation_id: SharingLinks_RemoveAllSharingLinks
capability: tenant-inventory-audit/admin-items/remove-all-sharing-links
method: POST
path: /v1/admin/items/removeAllSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 90 — SharingLinks_RemoveAllSharingLinks

## 1. Enforcing a tenant-wide ban on organization sharing links

A Fabric administrator's organization has decided that no Power BI report should ever be shared via an organization-wide link. Rather than hunting down every offending report, the administrator calls this operation once with `sharingLinkType` set to `OrgLink` to strip that link type from every item in the tenant.

## 2. Responding to a tenant-wide oversharing incident

A security review reveals that organization sharing links have been used broadly and inconsistently across the tenant, and the exact scope of affected items isn't known. This operation removes the sharing link type tenant-wide without requiring the admin to first identify every affected item.

## 3. Periodic tenant-wide sharing hygiene

An administrator runs a recurring hygiene process that periodically clears all organization-wide sharing links tenant-wide as standing policy, rather than maintaining and submitting an item list each time.
