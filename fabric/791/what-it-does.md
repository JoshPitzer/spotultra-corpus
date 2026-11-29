---
plane: Fabric
spotultra_id: "791"
operation_id: Items_GetShareSubscription
capability: shares/share-subscription/get
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 791 — Items_GetShareSubscription

## Operation

GET `/v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets one Share Subscription item, including its status, the producer tenant and the content version last synchronized.

## What it returns or changes

A read. The 200 response is a subscription with the common item fields (`id`, `logicalId`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`) and `properties`: `status` (`Pending`, `Active`, `Revoked` or `Expired`), `producerTenantDetails` (the producer tenant's id, display name and verified domain name) and `shareVersion` (the producer content version last synchronized, null until the first synchronization). An unknown subscription returns `ItemNotFound`.

## Who can call it and at what scope

Scoped to one Share Subscription in one workspace. The caller needs read permission on the Share Subscription. Delegated scopes: Item.Read.All or Item.ReadWrite.All. The tenant admin switches *Enable Share Subscription*, *Users can accept external data shares* and *Enable Share Item* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

The Share Subscription item is in Preview. No throttling limit is stated.
