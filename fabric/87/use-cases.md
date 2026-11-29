---
plane: Fabric
spotultra_id: "87"
operation_id: SharingLinks_BulkRemoveSharingLinks
capability: tenant-inventory-audit/admin-items/bulk-remove-sharing-links
method: POST
path: /v1/admin/items/bulkRemoveSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 87 — SharingLinks_BulkRemoveSharingLinks

## 1. Cleaning up over-shared reports after an audit

A Fabric administrator has just run an audit and identified a specific list of Power BI reports that were shared organization-wide inappropriately. Submitting that list of item ids and types to this operation removes the organization sharing link from each one in a single bulk call.

## 2. Responding to a data exposure incident

A tenant admin discovers that several specific reports were accidentally shared to the whole organization and needs to revoke that access quickly and confirm which removals succeeded. This operation removes the sharing links for exactly those items and reports back a per-item success or not-found status.

## 3. Periodic bulk cleanup of known offending items

An administrator maintains a recurring process that collects up to 500 items known to have organization sharing links needing removal — for example, flagged by a separate compliance check — and submits them together instead of removing links one item at a time.
