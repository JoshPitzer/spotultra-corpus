---
plane: Fabric
spotultra_id: "89"
operation_id: ExternalDataSharesProvider_ListExternalDataShares
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/admin/items/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

## Spec source

`tools/sources/authoring/external-data-shares/actions/external-data-shares.json` — the operation located by `"x-spotultra-spotultra-id": "89"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/external-data-shares/actions/external-data-shares.json` (spec record)

"Lists the external data shares in the tenant." (`paths["/v1/admin/items/externalDataShares"]["get"].summary`)
"This API supports pagination." (`paths["/v1/admin/items/externalDataShares"]["get"].description`)
"## Permissions — The caller must be a Fabric administrator or authenticate using a service principal." (`paths["/v1/admin/items/externalDataShares"]["get"].description`)
"## Required Delegated Scopes — Tenant.ReadWrite.All" (`paths["/v1/admin/items/externalDataShares"]["get"].description`)
"## Required Tenant Settings — To use this API, enable the *External data sharing* admin switch for the calling principal." (`paths["/v1/admin/items/externalDataShares"]["get"].description`)
"## Limitations — Maximum 10 requests per minute." (`paths["/v1/admin/items/externalDataShares"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/external-data-shares-provider/list-external-data-shares

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
"GET https://api.fabric.microsoft.com/v1/admin/items/externalDataShares" with optional `continuationToken` query parameter.
Response schema `ExternalDataShares` contains a `value` array of `ExternalDataShare` objects, each with `id`, `paths`, `creatorPrincipal`, `recipient`, `status` (Pending, Active, Revoked, InvitationExpired), `expirationTimeUtc`, `workspaceId`, `itemId`, `invitationUrl`, and `acceptedByTenantId`.
