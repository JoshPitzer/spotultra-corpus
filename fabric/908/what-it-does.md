---
plane: Fabric
spotultra_id: "908"
operation_id: Recipients_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 908 — Recipients_Bulk_Add_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkAdd?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Adds one or more user or service principal recipients to a Share, so the share is offered to them; assets are added with fabric/905 and policies with fabric/910.

The body needs `recipients`, at least one; each recipient has a `type`: `User`, identified by either `userPrincipalName` or `email` (not both) and optionally its home `tenantId`, or `ServicePrincipal`, identified by its object ID `principalId` and its home `tenantId`, both required. A user can be named by sign-in name or email; a service principal only by its Microsoft Entra object ID.

## What it returns or changes

Adds the recipients to the share. It is long-running: 200 means done and carries the result, and 202 means the change is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it; the result is available when the operation completes. The 200 result is a `value` list of share recipients, each with `recipient` (the identity: `User` with `userPrincipalName` or `email` and `tenantId`, or `ServicePrincipal` with `principalId` and `tenantId`), `invitationAcceptanceStatus` (`Pending` or `Active`), `addedDateTime`, and `invitationAcceptedDateTime`, which is omitted until the recipient accepts; the spec copy does not say whether it holds only the added recipients or all of them. Each change to a share's assets, recipients or policies increments its `shareVersion`, which fabric/789 returns. The spec copy does not say whether recipients are notified; the share's invitation URL is read with fabric/789.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs write permission on the share and reshare permission on each affected asset. Each recipient must already have read access to every asset in the share, including read access to its data: for a lakehouse with OneLake security on, the workspace Viewer role is not enough, while Contributor is. Delegated scopes: Item.ReadWrite.All and Item.Reshare.All, both. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. Errors: `InvalidRecipient` (a malformed identity), `ShareRecipientAlreadyExists`, `ItemNotFound` (no such share) and 400 `ShareValidationErrorCode` when a recipient lacks read access to an asset ("Share validation failed for recipientAccess: Recipient '<name>' does not have read access to shared asset '<itemId>'.").
