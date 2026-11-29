---
plane: Fabric
spotultra_id: "360"
operation_id: ExternalDataSharesProvider_CreateExternalDataShare
capability: external-data-shares/external-data-shares/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

## Spec source

`tools/sources/authoring/external-data-shares/actions/external-data-shares.json` — the operation located by `"x-spotultra-spotultra-id": "360"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/external-data-shares/actions/external-data-shares.json` (spec record)

"Creates an external data share for a given path or list of paths in the specified item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["post"].summary`)
"## Permissions — The caller must have *read* and *reshare* permissions on the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["post"].description`)
"## Required Delegated Scopes — Item APIs can have one of these scopes in their token: Generic scope: Item.ExternalDataShare.All. Specific scope: *itemType*.ExternalDataShare.All, for example: Lakehouse.ExternalDataShare.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["post"].description`)
"## Required Tenant Settings — To use this API, enable the *External data sharing* admin switch for the calling principal." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["post"].description`)
"## Limitations — Maximum 10 requests per minute. Supported item types: see External data sharing in Microsoft Fabric - Supported item types." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares"]["post"].description`)
`paths`: "The path or list of paths that are to be externally shared. You can share up to 100 paths in each share. A valid path to an external data share must start with "Files/" or "Tables/". You can't share the root folder itself (Files or Tables)." (`definitions["externaldatasharing.CreateExternalDataShareRequest"].properties.paths.description`)
`recipient`: "An external data share recipient that is a user, identified by user principal name (email address). This is the default recipient type." (`definitions["externaldatasharing.ExternalDataShareUserRecipient"].description`) "An external data share recipient that is a service principal, identified by principal ID and tenant ID." (`definitions["externaldatasharing.ExternalDataShareSPRecipient"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/external-data-shares-provider/create-external-data-share

Supported Microsoft Entra identities: users, service principals and managed identities.
"POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares" with `workspaceId`, `itemId` path parameters.
Request body `CreateExternalDataShareRequest`: two members, `paths` and `recipient`, described under the spec record above.
"201 Created" response returns the new `ExternalDataShare` object and a `Location` header pointing to it.

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/governance/external-data-sharing-overview.md

External data sharing shares data with users in another Fabric tenant. Its share links do not work for users in the tenant where the share was created, and the page points to OneLake shortcuts for sharing with users in the same tenant.

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/fundamentals/share-items.md

Besides workspace roles, item-level permissions are granted by sharing the item or by granting direct access, both described as steps in the Fabric portal (Share, Manage permissions, Direct access).
