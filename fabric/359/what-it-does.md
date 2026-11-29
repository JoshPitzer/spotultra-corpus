---
plane: Fabric
spotultra_id: "359"
operation_id: ExternalDataSharesProvider_ListExternalDataSharesInItem
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the list of external data shares that exist for one specified item in one specified workspace. An external data share is a grant that lets a recipient outside the item's normal permission boundary — a user or a service principal, possibly in another tenant — reach specific paths inside that item, such as a Lakehouse's Files or Tables folders. This operation is scoped to a single workspace and item, identified by their IDs in the request path, rather than surfacing shares across the whole tenant.

Results are returned as a page of external data share records and the API supports continuation-token pagination for items that have many shares.

## What it returns or changes

Each returned entry includes the share's ID, the path or paths that were shared, the principal who created the share, the recipient invited to accept it (a user or a service principal), the share's current status (Pending, Active, Revoked, or InvitationExpired), the invitation's expiration time, the workspace and item IDs the share belongs to, the invitation URL, and — once accepted — the tenant ID that accepted it. Besides the required `workspaceId` and `itemId` path parameters, the only supported query parameter is `continuationToken`, used to retrieve the next page of results.

## Who can call it and at what scope

Caller-scoped to the specified item: results cover only external data shares that exist for the one item named in the request, not the whole tenant. The caller must have *read* and *reshare* permissions on that item. The call requires either the generic Item.ExternalDataShare.All delegated scope or an item-type-specific scope such as Lakehouse.ExternalDataShare.All, and the tenant's *External data sharing* admin switch must be enabled for the calling principal. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 10 requests per minute. Results are paginated via a continuation token.
