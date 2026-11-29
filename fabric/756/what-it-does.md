---
plane: Fabric
spotultra_id: "756"
operation_id: SurgeProtection_GetBlockedActor
capability: capacities/surge-protection/get-blocked-actor
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 756 — SurgeProtection_GetBlockedActor

## Operation

GET `/v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets one blocked actor on a Fabric capacity: which workspace is blocked and when the block expires.

## What it returns or changes

This is a read operation and changes nothing. The 200 response is the blocked actor, with `id`, `actorDetails` (`actorType`, currently `Workspace`, and `workspaceId`) and `expirationPolicy` (`policyType` `NeverExpire`, or `ExpireAfterDate` with `expireAfterDateTime` in UTC).

## Who can call it and at what scope

The call is scoped to one capacity. The caller must be a capacity admin. Delegated scopes: Capacity.Read.All or Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. The documented error `BlockedActorNotFound` means no blocked actor with that ID exists on the capacity. No preview status is stated.
