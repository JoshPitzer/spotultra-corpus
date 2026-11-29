---
plane: Fabric
spotultra_id: "363"
operation_id: ExternalDataSharesProvider_RevokeExternalDataShare
capability: external-data-shares/external-data-shares/revoke
method: POST
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 363 — ExternalDataSharesProvider_RevokeExternalDataShare

## Spec source

`tools/sources/authoring/external-data-shares/actions/external-data-shares.json` — the operation located by `"x-spotultra-spotultra-id": "363"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/external-data-shares/actions/external-data-shares.json` (spec record)

"Revokes the specified external data share. This action cannot be undone." (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].summary`)
"## Permissions — The caller must be a Fabric administrator." (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`)
"## Required Delegated Scopes — Tenant.ReadWrite.All" (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`)
"## Required Tenant Settings — To use this API, enable the *External data sharing* admin switch for the calling principal." (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`)
"## Limitations — Maximum 10 requests per minute." (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`)
Note: this page's title and URI confirm the operation is registered under the Fabric **admin** API surface (`/v1/admin/...`), distinct from the identically-named core-surface operation at `/v1/workspaces/.../revoke` (see Fabric 364). The admin page states the permission requirement as "The caller must be a Fabric administrator" (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke"]["post"].description`) with the Tenant.ReadWrite.All scope, matching the admin-scope pattern used by the tenant-wide list operation (Fabric 89), rather than the item-level "read and reshare permissions" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["get"].description`) wording used on the core-surface pages.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/external-data-shares-provider/revoke-external-data-share

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
"POST https://api.fabric.microsoft.com/v1/admin/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke" with `workspaceId`, `itemId`, `externalDataShareId` path parameters.
`200 OK` is returned on success, with no response body defined.
