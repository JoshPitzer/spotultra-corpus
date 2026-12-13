---
plane: Fabric
spotultra_id: "859"
operation_id: Items_Preview_Share_(beta)
capability: shares/share/preview-share
method: GET
path: /v1/tenants/{producerTenantId}/workspaces/{producerWorkspaceId}/shares/{producerShareId}/preview?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 859 — Items_Preview_Share_(beta)

## Operation

GET `/v1/tenants/{producerTenantId}/workspaces/{producerWorkspaceId}/shares/{producerShareId}/preview?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Previews a Share that a producer has offered to the caller, before the caller accepts it: the producer tenant, the items offered, the policies attached and when it was shared.

The share is addressed by the producer's IDs, `producerTenantId`, `producerWorkspaceId` and `producerShareId`, not by a workspace of the caller's or an invitation URL.

## What it returns or changes

A read. The 200 response has `shareId`, `recipient` (the caller's recipient identity: `User` with `userPrincipalName`, `email` and `tenantId`, or `ServicePrincipal` with `principalId` and `tenantId`), `items` (each with `item`, `itemType`, `displayName` and `shareAs`, which is `MirroredOneLake` or `Self`), `producerTenantDetails` (the producer tenant's `tenantId`, `displayName` and `verifiedDomainName`), `sharePolicies` (each with `id` and `type`, such as `ShareExpiration` with its `properties.expirationDateTime`) and `sharedDateTime`. Nothing is accepted or created.

## Who can call it and at what scope

Scoped to one share in another tenant. The caller must be a recipient to whom the share is offered; no workspace role is needed. Delegated scopes: Item.Read.All or Item.ReadWrite.All. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. Errors: `ShareNotFound` (the share does not exist or is not offered to the caller) and `RecipientAccessDenied` (the caller is not a recipient of the share). The spec copy does not say how a recipient learns the three producer IDs.
