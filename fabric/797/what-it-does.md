---
plane: Fabric
spotultra_id: "797"
operation_id: SurgeProtection_UpdateBlockedActor
capability: capacities/surge-protection/update-blocked-actor
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 797 — SurgeProtection_UpdateBlockedActor

## Operation

PATCH `/v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates when an existing block on a Fabric capacity expires, by replacing the blocked actor's expiration policy.

## What it returns or changes

This operation changes the block's expiration. The request carries `expirationPolicy` (`NeverExpire`, or `ExpireAfterDate` with `expireAfterDateTime` in UTC). The 200 response returns the blocked actor with `id`, `actorDetails` (`actorType`, currently `Workspace`, and `workspaceId`) and `expirationPolicy` (`policyType` `NeverExpire`, or `ExpireAfterDate` with `expireAfterDateTime` in UTC).

## Who can call it and at what scope

The call is scoped to one capacity. The caller must be a capacity admin. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. Documented errors: `InvalidRequest` (malformed body or invalid values) and `BlockedActorNotFound`. No preview status is stated.
