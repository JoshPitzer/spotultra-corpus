---
plane: Fabric
spotultra_id: "363"
operation_id: ExternalDataSharesProvider_RevokeExternalDataShare
capability: external-data-shares/external-data-shares/revoke
method: POST
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

## Operation

POST `/v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Revokes one specific external data share, identified by its ID, ending the recipient's access to the shared paths. This is an admin-surface operation: it is reached through the `/v1/admin/...` path and is intended for a Fabric administrator acting on any workspace's item, rather than an item owner acting on their own item. The share's record is preserved with its status updated, unlike deletion, which removes the record. Microsoft's documentation states this action cannot be undone.

## What it returns or changes

Changes the named external data share's status to Revoked, tenant-wide in reach — any workspace and item the administrator specifies, not only ones the administrator personally owns. The recipient can no longer use the share to reach the previously shared paths. A successful call returns 200 OK with no response body.

## Who can call it and at what scope

Tenant-wide, administrator scope: per Microsoft's documentation for this admin-surface operation, the caller must be a Fabric administrator, and the call requires the Tenant.ReadWrite.All delegated scope — the same permission model used by the tenant-wide list operation, rather than the item-owner "read and reshare" model used by the core-surface operations. The tenant's *External data sharing* admin switch must be enabled for the calling principal. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 10 requests per minute. The revocation cannot be undone.
