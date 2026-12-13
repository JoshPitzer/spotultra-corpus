---
plane: Fabric
spotultra_id: "878"
operation_id: Recipients_List_(beta)
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 878 — Recipients_List_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/shares/{shareId}/recipients?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the recipients of a Share, the users and service principals it is offered to, with whether each has accepted the invitation; the share's assets are listed by fabric/877 and its policies by fabric/879.

## What it returns or changes

A read. The 200 response has a `value` array of recipients, each with `recipient` (the identity: `User` with `userPrincipalName` or `email` and `tenantId`, or `ServicePrincipal` with `principalId` and `tenantId`), `invitationAcceptanceStatus` (`Pending` or `Active`), `addedDateTime`, and `invitationAcceptedDateTime`, which is omitted until the recipient accepts. Results are paged: pass the returned `continuationToken` (or follow `continuationUri`) to get the next page. Errors: `InvalidItemType` (the item is not a share) and `ItemNotFound` (no such share).

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs read permission on the share. Delegated scopes: Item.Read.All or Item.ReadWrite.All. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header.
