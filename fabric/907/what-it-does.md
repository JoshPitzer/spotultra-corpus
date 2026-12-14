---
plane: Fabric
spotultra_id: "907"
operation_id: Items_Initialize_Share_(beta)
capability: shares/share/initialize-share
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/initializeShare?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 907 — Items_Initialize_Share_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/initializeShare?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Initializes an existing, empty Share by adding its assets, its recipients and at least one policy in one atomic call.

The body needs `assets` (at least one, each an item reference with `referenceType` `ById`, `itemId` and `workspaceId`, and optionally `shareAs`, `MirroredOneLake` or `Self`) and `recipients` (at least one; each recipient has a `type`: `User`, identified by either `userPrincipalName` or `email` (not both) and optionally its home `tenantId`, or `ServicePrincipal`, identified by its object ID `principalId` and its home `tenantId`, both required). It requires `sharePolicies` (at least one), each a `ShareExpiration` policy with `properties.expirationDateTime`, a future UTC time.

## What it returns or changes

Adds the assets, recipients and policies together. It is long-running: 200 means done and carries the result, and 202 means the change is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it; the result is available when the operation completes. The 200 result is the share, with the common item fields (`id`, `logicalId`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`) and `properties`: `invitationUrl` (available once the share has content), `shareStatus` (`Active` or `Expired`) and `shareVersion`. A share is initialized once this operation, or the first bulk add of content, succeeds.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs write permission on the share and reshare permission on each asset. Delegated scopes: Item.ReadWrite.All and Item.Reshare.All, both. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. It works only once per share. Errors: `InvalidRequest` (not at least one asset and one recipient), `ShareAlreadyInitialized`, `InvalidRecipient`, `InvalidExpirationDateTime` (an expiration that is not a future UTC time) and `ItemNotFound` (the share or an asset was not found).
