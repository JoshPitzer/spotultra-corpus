---
plane: Fabric
spotultra_id: "807"
operation_id: Items_UpdateShareSubscription
capability: shares/share-subscription/update
method: PATCH
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 807 — Items_UpdateShareSubscription

## Operation

PATCH `/v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates a Share Subscription's display name or description.

The body takes optional `displayName` and `description` (up to 256 characters).

## What it returns or changes

Changes the subscription's metadata and returns 200 with the updated subscription: the common item fields (`id`, `logicalId`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`) and `properties`: `status` (`Pending`, `Active`, `Revoked` or `Expired`), `producerTenantDetails` (the producer tenant's id, display name and verified domain name) and `shareVersion` (the producer content version last synchronized, null until the first synchronization).

## Who can call it and at what scope

Scoped to one Share Subscription in one workspace. The caller needs read and write permission on the Share Subscription. Delegated scope: Item.ReadWrite.All. The tenant admin switches *Enable Share Subscription*, *Users can accept external data shares* and *Enable Share Item* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

The Share Subscription item is in Preview. Errors include `ItemNotFound` and `InvalidRequest`. No throttling limit is stated.
