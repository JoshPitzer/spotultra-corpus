---
plane: Fabric
spotultra_id: "909"
operation_id: Recipients_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 909 — Recipients_Bulk_Remove_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkRemove?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Withdraws one or more recipients from a Share, identified by their recipient identity, so the share is no longer offered to them; assets are removed with fabric/906 and policies with fabric/911.

The body needs `recipients`, at least one; each recipient has a `type`: `User`, identified by either `userPrincipalName` or `email` (not both) and optionally its home `tenantId`, or `ServicePrincipal`, identified by its object ID `principalId` and its home `tenantId`, both required. Send the identity as fabric/878 returns it.

## What it returns or changes

Removes the recipients from the share. It is long-running: 200 means done, with no body, and 202 means the change is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it. Each change to a share's assets, recipients or policies increments its `shareVersion`, which fabric/789 returns. The spec copy does not describe what happens to a Share Subscription the withdrawn recipient already created.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs write permission on the share and reshare permission on each affected asset. Delegated scopes: Item.ReadWrite.All and Item.Reshare.All, both. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. Errors: `InvalidRecipient` (a malformed identity), `ShareRecipientNotFound` (the identity is not on the share) and `ItemNotFound` (no such share).
