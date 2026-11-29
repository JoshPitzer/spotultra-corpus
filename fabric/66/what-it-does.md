---
plane: Fabric
spotultra_id: "66"
operation_id: ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails
capability: external-data-shares/share-invitations/get
method: GET
path: /v1/externalDataShares/invitations/{invitationId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 66 — ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails

## Operation

GET `/v1/externalDataShares/invitations/{invitationId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns information about one external data share invitation, identified by `invitationId` and the invitation's `providerTenantId`. External data sharing lets a Fabric tenant share OneLake data with a recipient in a different tenant; this call lets the recipient look up the details of an invitation they've received before deciding whether to accept it. It is a read-only lookup — it does not accept the invitation or create anything.

The response identifies who is sharing the data and what is being shared: the provider tenant's identity and the list of paths (folders or tables) included in the share.

## What it returns or changes

The response is an `ExternalDataShareInvitationDetails` object with two parts: `providerTenantDetails` — the provider tenant's ID, display name, and verified domain name — and `pathsDetails` — a list of the shared paths, each with a path ID, a type (Folder or Table), and a name. This is the information a recipient needs to identify the data being offered and, if accepting, the `pathId` values needed for that follow-up call. The operation does not change any tenant state.

## Who can call it and at what scope

The lookup is scoped to the single invitation identified by `invitationId` and its `providerTenantId` — not tenant-wide. The caller needs the delegated scope ExternalDataShare.Accept.All, and the tenant setting that allows users to accept external data shares must be enabled for the calling principal. Both user identities and service principal or managed identities are supported.

## Limitations

Maximum 10 requests per minute. The service also enforces a general rate limit; when exceeded it returns a 429 response with a `Retry-After` header indicating how long to wait. An external data share cannot be accepted within the same tenant it was shared from. No plan restrictions or preview/beta flags are stated for this operation.
