---
plane: Fabric
spotultra_id: "364"
operation_id: ExternalDataSharesProvider_RevokeExternalDataShare
capability: external-data-shares/external-data-shares/revoke
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

## Spec source

`tools/sources/authoring/external-data-shares/actions/external-data-shares.json` — the operation located by `"x-spotultra-spotultra-id": "364"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/external-data-shares/actions/external-data-shares.json` (spec record)

"Revokes the specified external data share. This action cannot be undone." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].summary`)
"## Permissions — The caller must have *read* and *reshare* permissions on the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`)
"## Required Delegated Scopes — Item APIs can have one of these scopes in their token: Generic scope: Item.ExternalDataShare.All. Specific scope: *itemType*.ExternalDataShare.All, for example: Lakehouse.ExternalDataShare.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`)
"## Required Tenant Settings — To use this API, enable the *External data sharing* admin switch for the calling principal." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`)
"## Limitations — Maximum 10 requests per minute." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`)
Note: this page is registered under the Fabric **core** API surface, distinct from the identically-named admin-surface operation at `/v1/admin/workspaces/.../revoke` (see Fabric 363). This page states the item-owner permission model — "read and reshare permissions" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`) on the item plus the Item.ExternalDataShare.All (or item-type-specific) scope — matching the pattern used by the other item-scoped operations on this item (list, create, delete, get), rather than the Fabric-administrator, Tenant.ReadWrite.All model used on the admin-surface page.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/external-data-shares-provider/revoke-external-data-share

Supported Microsoft Entra identities: users, service principals and managed identities.
"POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke" with `workspaceId`, `itemId`, `externalDataShareId` path parameters.
`200 OK` signals that the request completed; no response body is defined.
