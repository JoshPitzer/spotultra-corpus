---
plane: Fabric
spotultra_id: "66"
operation_id: ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails
capability: external-data-shares/share-invitations/get
method: GET
path: /v1/externalDataShares/invitations/{invitationId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 66 — ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails

## Spec source

`tools/sources/authoring/external-data-shares/actions/share-invitations.json` — the operation located by `"x-spotultra-spotultra-id": "66"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/external-data-shares/actions/share-invitations.json` (spec record)

"Returns information about an external data share invitation." (`paths["/v1/externalDataShares/invitations/{invitationId}"]["get"].summary`)
Required Delegated Scopes: ExternalDataShare.Accept.All. (`paths["/v1/externalDataShares/invitations/{invitationId}"]["get"].description`)
Required Tenant Settings: "To use this API, enable the *Users can accept external data shares* admin switch for the calling principal." (`paths["/v1/externalDataShares/invitations/{invitationId}"]["get"].description`)
Limitations: "Maximum 10 requests per minute." (`paths["/v1/externalDataShares/invitations/{invitationId}"]["get"].description`)
Errors: `429 Too Many Requests` returns an `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error code ExternalDataShareCannotBeAcceptedInTheSameTenant ("An External Data Share cannot be accepted in the same tenant" (`paths["/v1/externalDataShares/invitations/{invitationId}"]["get"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/external-data-shares-recipient/get-external-data-share-invitation-details

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/externalDataShares/invitations/{invitationId}?providerTenantId={providerTenantId}`.
URI parameters: two required uuids — `invitationId` in the path identifies which external data share invitation to read, and `providerTenantId` in the query string identifies the tenant of the share's provider.
Response (200 OK, `ExternalDataShareInvitationDetails`): `providerTenantDetails` (`ExternalDataShareProviderTenantDetails`: `tenantId`, `displayName`, `verifiedDomainName` of the provider tenant) and `pathsDetails` (array of `ExternalDataSharePathDetails`, each with `pathId`, `type` — Folder or Table — and `name` of the shared content).
Sample response: a 200 body with `providerTenantDetails` carrying `tenantId` (string, uuid), `displayName` and `verifiedDomainName` (strings), and a `pathsDetails` array whose entries carry `pathId` (string, uuid), `type` and `name` (strings), all always present.
