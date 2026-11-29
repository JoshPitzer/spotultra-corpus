---
plane: Fabric
spotultra_id: "362"
operation_id: ExternalDataSharesProvider_GetExternalDataShare
capability: external-data-shares/external-data-shares/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the full details of one specific external data share, identified by its ID, on a specified item in a specified workspace. Rather than returning a list, this call resolves a single, already-identified share to everything the API knows about it: what was shared, with whom, and its current state.

## What it returns or changes

The response is one ExternalDataShare object containing the share's ID, the path or paths that were shared, the principal who created the share, the recipient invited to accept it (a user or a service principal), the share's current status (Pending, Active, Revoked, or InvitationExpired), the invitation's expiration time, the workspace and item IDs the share belongs to, the invitation URL, and — once accepted — the tenant ID that accepted it.

## Who can call it and at what scope

Caller-scoped to the specified item: only the one share, on the one item, named in the request is returned; it does not surface information about shares on other items. The caller must have *read* and *reshare* permissions on that item. The call requires either the generic Item.ExternalDataShare.All delegated scope or an item-type-specific scope such as Lakehouse.ExternalDataShare.All, and the tenant's *External data sharing* admin switch must be enabled for the calling principal. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 10 requests per minute.
