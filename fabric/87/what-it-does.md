---
plane: Fabric
spotultra_id: "87"
operation_id: SharingLinks_BulkRemoveSharingLinks
capability: tenant-inventory-audit/admin-items/bulk-remove-sharing-links
method: POST
path: /v1/admin/items/bulkRemoveSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 87 — SharingLinks_BulkRemoveSharingLinks

## Operation

POST `/v1/admin/items/bulkRemoveSharingLinks` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes organization-wide sharing links from a caller-specified set of Fabric items in a single call. The caller supplies a list of items — each identified by id and item type — plus the type of sharing link to remove; currently the only supported link type is `OrgLink`, the link that grants access to the entire organization. Only Power BI Reports are supported for removal. The action is destructive and cannot be undone.

Because processing a batch may take time, the operation runs as a long-running operation: it can return a 202 Accepted response with a `Location` header and an operation id that can be polled to track completion, in addition to an immediate 200 response when processing finishes synchronously.

## What it returns or changes

This is a write operation: for each item in the request it deletes that item's organization sharing link of the specified type. The 200 response carries `itemRemoveSharingLinksStatus`, containing each submitted item’s id, type, and per-item status — `Succeeded` (all sharing links of that type were removed) or `NotFound` (the item id, label, or type wasn't found) — plus the `sharingLinkType` that was processed. Up to 500 Fabric items can be included per request.

## Who can call it and at what scope

This is a Fabric tenant-admin operation under the `/admin/` path: it acts on any items the caller lists, anywhere in the tenant, not just items in workspaces the caller belongs to. The caller must be a Fabric administrator. The required delegated scope is Tenant.ReadWrite.All. Supported identities are a user (holding Fabric administrator rights) or a service principal / managed identity.

## Limitations

Maximum 10 requests per minute. Each request can process sharing links for up to 500 Fabric items. Only Power BI Reports are supported. This API is part of a Preview release and is provided for evaluation and development purposes only; it isn't recommended for production use.
