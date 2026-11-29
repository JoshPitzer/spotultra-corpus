---
plane: Fabric
spotultra_id: "359"
operation_id: ExternalDataSharesProvider_ListExternalDataSharesInItem
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

## Spec source

`tools/sources/authoring/external-data-shares/actions/external-data-shares.json` — the operation located by `"x-spotultra-spotultra-id": "359"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/external-data-shares/actions/external-data-shares.json` (spec record)

"Returns a list of the external data shares that exist for the specified item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["get"].summary`)
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["get"].description`)
"## Permissions — The caller must have *read* and *reshare* permissions on the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["get"].description`)
"## Required Delegated Scopes — Item APIs can have one of these scopes in their token: Generic scope: Item.ExternalDataShare.All. Specific scope: *itemType*.ExternalDataShare.All, for example: Lakehouse.ExternalDataShare.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["get"].description`)
"## Required Tenant Settings — To use this API, enable the *External data sharing* admin switch for the calling principal." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["get"].description`)
"## Limitations — Maximum 10 requests per minute." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/external-data-shares-provider/list-external-data-shares-in-item

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
"GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares" with `workspaceId`, `itemId` path parameters and optional `continuationToken` query parameter.
Response schema `ExternalDataShares` contains a `value` array of `ExternalDataShare` objects, each with `id`, `paths`, `creatorPrincipal`, `recipient`, `status` (Pending, Active, Revoked, InvitationExpired), `expirationTimeUtc`, `workspaceId`, `itemId`, `invitationUrl`, and `acceptedByTenantId`.
