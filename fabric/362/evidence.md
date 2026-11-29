---
plane: Fabric
spotultra_id: "362"
operation_id: ExternalDataSharesProvider_GetExternalDataShare
capability: external-data-shares/external-data-shares/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

## Spec source

`tools/sources/authoring/external-data-shares/actions/external-data-shares.json` — the operation located by `"x-spotultra-spotultra-id": "362"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/external-data-shares/actions/external-data-shares.json` (spec record)

"Returns the details of the specified external data share." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["get"].summary`)
"## Permissions — The caller must have *read* and *reshare* permissions on the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["get"].description`)
"## Required Delegated Scopes — Item APIs can have one of these scopes in their token: Generic scope: Item.ExternalDataShare.All. Specific scope: *itemType*.ExternalDataShare.All, for example: Lakehouse.ExternalDataShare.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["get"].description`)
"## Required Tenant Settings — To use this API, enable the *External data sharing* admin switch for the calling principal." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["get"].description`)
"## Limitations — Maximum 10 requests per minute." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/external-data-shares-provider/get-external-data-share

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
"GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}" with `workspaceId`, `itemId`, `externalDataShareId` path parameters.
Response schema `ExternalDataShare`: "id", "paths", "creatorPrincipal", "recipient", "status" (Pending, Active, Revoked, InvitationExpired), "expirationTimeUtc", "workspaceId", "itemId", "invitationUrl", "acceptedByTenantId".
