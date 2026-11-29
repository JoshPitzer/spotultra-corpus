---
plane: Fabric
spotultra_id: "89"
operation_id: ExternalDataSharesProvider_ListExternalDataShares
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/admin/items/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

## Operation

GET `/v1/admin/items/externalDataShares` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the external data shares that exist across the entire tenant. An external data share is a grant that lets a recipient outside the normal permission boundary of a Fabric item — a user or a service principal, possibly in another tenant — reach specific paths inside that item, such as a Lakehouse's Files or Tables folders. This operation is not limited to one workspace or one item: it surfaces every such share a Fabric administrator's tenant-wide view can see.

Results are returned as a page of external data share records and the API supports continuation-token pagination, so a caller with many shares to review pages through them rather than getting one unbounded response.

## What it returns or changes

Each returned entry includes the share's ID, the path or paths that were shared, the principal who created the share (a user, service principal, group, service principal profile, or the entire tenant), the recipient invited to accept it (a user or a service principal), the share's current status (Pending, Active, Revoked, or InvitationExpired), the invitation's expiration time, the workspace and item the share belongs to, the invitation URL, and — once accepted — the tenant ID that accepted it. The only supported parameter is `continuationToken`, used to retrieve the next page of results.

## Who can call it and at what scope

Tenant-wide: the results cover every external data share in the tenant, not only ones the caller created. The caller must be a Fabric administrator, or must authenticate using a service principal. The call requires the Tenant.ReadWrite.All delegated scope, and the tenant's *External data sharing* admin switch must be enabled for the calling principal. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 10 requests per minute. Results are paginated via a continuation token.
