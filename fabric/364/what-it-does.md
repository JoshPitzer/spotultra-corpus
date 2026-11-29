---
plane: Fabric
spotultra_id: "364"
operation_id: ExternalDataSharesProvider_RevokeExternalDataShare
capability: external-data-shares/external-data-shares/revoke
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Revokes one specific external data share, identified by its ID, on a specified item in a specified workspace, ending the recipient's access to the shared paths. This is a core-surface, item-scoped operation: it is called by someone with permission on the item itself — typically the item owner or a collaborator with reshare rights — rather than by a tenant administrator acting on items they don't own. The share's record is preserved with its status updated to Revoked, unlike deletion, which removes the record entirely. Microsoft's documentation states this action cannot be undone.

## What it returns or changes

Changes the named external data share's status to Revoked. The recipient can no longer use the share to reach the previously shared paths. A successful call returns 200 OK with no response body.

## Who can call it and at what scope

Caller-scoped to the specified item: the effect is limited to the one share, on the one item, named in the request. The caller must have *read* and *reshare* permissions on that item. The call requires either the generic Item.ExternalDataShare.All delegated scope or an item-type-specific scope such as Lakehouse.ExternalDataShare.All, and the tenant's *External data sharing* admin switch must be enabled for the calling principal. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 10 requests per minute. The revocation cannot be undone.
