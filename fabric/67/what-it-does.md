---
plane: Fabric
spotultra_id: "67"
operation_id: ExternalDataSharesRecipient_AcceptExternalDataShareInvitation
capability: external-data-shares/share-invitations/accept
method: POST
path: /v1/externalDataShares/invitations/{invitationId}/accept
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 67 — ExternalDataSharesRecipient_AcceptExternalDataShareInvitation

## Operation

POST `/v1/externalDataShares/invitations/{invitationId}/accept` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation accepts an external data share invitation on the recipient's behalf, bringing the shared data into a specified data item in the recipient's own tenant. It identifies the invitation by `invitationId`, and the request body identifies the provider tenant, the target workspace, the target item, and how the shared data should be materialized.

Accepting currently means creating OneLake shortcuts: the request supplies a `ShortcutCreation` payload naming a path in the target item (which must start with `Files/` or `Tables/`) and a list of the specific shared paths — identified by the `pathId` values returned when looking up the invitation's details — each paired with the name to give its new shortcut. The call both accepts the invitation and creates the shortcuts in one step.

## What it returns or changes

The call creates one or more OneLake shortcuts in the specified workspace item, each shortcut pointing at one of the shared paths named in the request. The response lists every shortcut that was created, each with its workspace ID, item ID, path, and name — confirming exactly what was set up as a result of accepting the invitation.

## Who can call it and at what scope

The effect is scoped to the invitation being accepted and the single target item in the caller's own tenant — not tenant-wide. The caller must have write permissions on the target item, needs the delegated scope ExternalDataShare.Accept.All, and needs either the generic Item.ReadWrite.All scope or the specific *itemType*.ReadWrite.All scope for the target item type (for example Lakehouse.ReadWrite.All). The tenant setting that allows users to accept external data shares must be enabled for the calling principal. Both user identities and service principal or managed identities are supported.

## Limitations

Maximum 10 requests per minute. The service also enforces a general rate limit; when exceeded it returns a 429 response with a `Retry-After` header indicating how long to wait. An external data share cannot be accepted within the same tenant it was shared from, and the operation is not supported for every item type. No plan restrictions or preview/beta flags are stated for this operation.
