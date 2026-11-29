---
plane: Fabric
spotultra_id: "361"
operation_id: ExternalDataSharesProvider_DeleteExternalDataShare
capability: external-data-shares/external-data-shares/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

## Spec source

`tools/sources/authoring/external-data-shares/actions/external-data-shares.json` — the operation located by `"x-spotultra-spotultra-id": "361"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/external-data-shares/actions/external-data-shares.json` (spec record)

"Deletes the specified external data share." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["delete"].summary`)
"## Permissions — The caller must have *read* and *reshare* permissions on the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["delete"].description`)
"## Required Delegated Scopes — Item APIs can have one of these scopes in their token: Generic scope: Item.ExternalDataShare.All. Specific scope: *itemType*.ExternalDataShare.All, for example: Lakehouse.ExternalDataShare.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["delete"].description`)
"## Required Tenant Settings — To use this API, enable the *External data sharing* admin switch for the calling principal." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["delete"].description`)
"## Limitations — Maximum 10 requests per minute." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/external-data-shares-provider/delete-external-data-share

Supported Microsoft Entra identities: user, service principal and managed identity.
"DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}" with `workspaceId`, `itemId`, `externalDataShareId` path parameters.
Success returns 200 OK, and no response body is defined.
