---
plane: Fabric
spotultra_id: "913"
operation_id: Items_Synchronize_(beta)
capability: shares/share-subscription/synchronize
method: POST
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/synchronize?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 913 — Items_Synchronize_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/synchronize?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Synchronizes a Share Subscription: provisions the producer's shared content in the consumer's workspace as usable Fabric items and brings the subscription up to the producer's current published version.

The operation takes no body. Running it again is safe: it picks up content the producer added or removed and refreshed governance rules.

## What it returns or changes

Creates, updates or removes the consumer-side items of the subscription, and on success the subscription becomes `Active`. It is long-running: 200 means synchronization is complete, with no body, and 202 means it is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it. The provisioned items are listed afterwards with fabric/880 and the policies with fabric/881.

## Who can call it and at what scope

Scoped to one Share Subscription in one workspace. The caller needs a *contributor* workspace role and write permission on the Share Subscription. Delegated scope: Item.ReadWrite.All. The tenant admin switches *Enable Share Subscription*, *Enable Share Item* and *Users can accept external data shares* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share Subscription item is in Preview. A 429 response carries a `Retry-After` header. Errors: `ItemNotFound` (no such Share Subscription), `ExternalDataSharingDisabled` (a required tenant setting is off), `ShareSubscriptionRevoked` (the producer revoked the share), `ShareSubscriptionExpired` (the share or access expired) and `InvalidShareInvitation` (the subscription's producer reference is invalid).
