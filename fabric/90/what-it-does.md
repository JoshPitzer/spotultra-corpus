---
plane: Fabric
spotultra_id: "90"
operation_id: SharingLinks_RemoveAllSharingLinks
capability: tenant-inventory-audit/admin-items/remove-all-sharing-links
method: POST
path: /v1/admin/items/removeAllSharingLinks
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 90 — SharingLinks_RemoveAllSharingLinks

## Operation

POST `/v1/admin/items/removeAllSharingLinks` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes organization-wide sharing links of a specified type from every Fabric item in the entire tenant in one call. Unlike a bulk removal against a chosen item list, the caller does not supply any items here — the removal is a blanket, tenant-wide action. Only Power BI Reports are supported, and the only documented sharing link type is `OrgLink`, the link type that grants access to the whole organization. The action is destructive and cannot be undone.

Because it may affect a large number of items, the operation runs as a long-running operation: it can return a 202 Accepted response with a `Location` header and an operation id for tracking completion, or a 200 response when it completes synchronously.

## What it returns or changes

This is a write operation: it removes the specified sharing link type from every qualifying Fabric item across the tenant. A 200 response indicates the request completed; a 202 response indicates the removal is still in progress and can be tracked via the returned operation id and `Location` header. The only input is the `sharingLinkType` to remove.

## Who can call it and at what scope

This is a Fabric tenant-admin operation under the `/admin/` path: its effect spans every item in the tenant, not a single workspace or a caller-chosen subset. The caller must be a Fabric administrator. The required delegated scope is Tenant.ReadWrite.All. Supported identities are a user (holding Fabric administrator rights) or a service principal / managed identity.

## Limitations

Maximum 10 requests per minute. Only Power BI Reports are supported. This API is part of a Preview release and is provided for evaluation and development purposes only; it isn't recommended for production use.
