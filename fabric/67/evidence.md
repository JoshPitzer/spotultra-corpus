---
plane: Fabric
spotultra_id: "67"
operation_id: ExternalDataSharesRecipient_AcceptExternalDataShareInvitation
capability: external-data-shares/share-invitations/accept
method: POST
path: /v1/externalDataShares/invitations/{invitationId}/accept
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 67 — ExternalDataSharesRecipient_AcceptExternalDataShareInvitation

## Spec source

`tools/sources/authoring/external-data-shares/actions/share-invitations.json` — the operation located by `"x-spotultra-spotultra-id": "67"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/external-data-shares/actions/share-invitations.json` (spec record)

"Accepts an external data share invitation into a specified data item." (`paths["/v1/externalDataShares/invitations/{invitationId}/accept"]["post"].summary`)
Permissions: "The caller must have *write* permissions on the item." (`paths["/v1/externalDataShares/invitations/{invitationId}/accept"]["post"].description`)
Required Delegated Scopes: "ExternalDataShare.Accept.All and for the specified item, one of the 2 types of scopes: Generic scope: Item.ReadWrite.All; Specific scope: *itemType*.ReadWrite.All (for example: Lakehouse.ReadWrite.All)." (`paths["/v1/externalDataShares/invitations/{invitationId}/accept"]["post"].description`)
Required Tenant Settings: "To use this API, enable the *Users can accept external data shares* admin switch for the calling principal." (`paths["/v1/externalDataShares/invitations/{invitationId}/accept"]["post"].description`)
Limitations: "Maximum 10 requests per minute." (`paths["/v1/externalDataShares/invitations/{invitationId}/accept"]["post"].description`)
Request body (`AcceptExternalDataShareInvitationRequest`, required): `providerTenantId` (uuid) — the provider tenant ID; `workspaceId` (uuid) — the workspace ID; `itemId` (uuid) — the item ID; `payload` (`ExternalDataShareAcceptRequestPayload`, discriminated by `payloadType`). The `ShortcutCreation` payload type includes `path` (a full path in the target item, which "must start with \" (`definitions["externaldatasharing.ShortcutCreationPayload"].properties.path.description`)Files/\" or \"Tables/\"") and `createShortcutRequests` (list of `{pathId, shortcutName}` pairs, where `pathId` is "as returned by 'GetExternalDataShareInvitationDetails' operation" (`definitions["externaldatasharing.CreateExternalDataShareShortcutRequest"].properties.pathId.description`)).
Errors: `429 Too Many Requests` returns an `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error codes ExternalDataShareCannotBeAcceptedInTheSameTenant ("An External Data Share cannot be accepted in the same tenant" (`paths["/v1/externalDataShares/invitations/{invitationId}/accept"]["post"].responses.default.description`)) and ExternalDataShareOperationNotSupportedForItemType ("Item type is not supported for this operation" (`paths["/v1/externalDataShares/invitations/{invitationId}/accept"]["post"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/external-data-shares-recipient/accept-external-data-share-invitation

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/externalDataShares/invitations/{invitationId}/accept`.
URI parameters: `invitationId` (path, required, uuid) — the external data share invitation ID.
Response (200 OK, `AcceptExternalDataShareInvitationResponse`): `value` — a list of `ExternalDataShareShortcutInfo` objects (`workspaceId`, `itemId`, `path`, `name`), describing the shortcuts that were created.
Sample request: `POST https://api.fabric.microsoft.com/v1/externalDataShares/invitations/{invitationId}/accept` with a body holding the required `providerTenantId`, `workspaceId` and `itemId` (strings, uuid) and a required `payload` that describes the shortcuts to create, with a required `payloadType` (string, only `ShortcutCreation` allowed); the sample 200 response holds a `value` array with one entry per created shortcut, each carrying `workspaceId` and `itemId` (strings, uuid), `path` and `name` (strings).
