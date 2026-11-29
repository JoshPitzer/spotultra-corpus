---
plane: Fabric
spotultra_id: "813"
operation_id: SurgeProtection_CreateBlockedActor
capability: capacities/surge-protection/create-blocked-actor
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 813 — SurgeProtection_CreateBlockedActor

## Operation

POST `/v1/capacities/{capacityId}/surgeProtection/blockedActors` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Blocks a workspace on a Fabric capacity, so that its background operations are rejected regardless of capacity utilization. The block can be permanent or expire at a set time.

If the workspace is already blocked on the capacity, the existing block's expiration policy is overwritten and returned with 200; a new block is created and returned with 201.

## What it returns or changes

This operation adds or updates a blocked actor. The request needs `actorDetails` (`actorType` `Workspace` and `workspaceId`) and `expirationPolicy` (`NeverExpire`, or `ExpireAfterDate` with `expireAfterDateTime` in UTC). The response returns the blocked actor with `id`, `actorDetails` (`actorType`, currently `Workspace`, and `workspaceId`) and `expirationPolicy` (`policyType` `NeverExpire`, or `ExpireAfterDate` with `expireAfterDateTime` in UTC). With `ExpireAfterDate`, enforcement stops as soon as the time passes, though the record may still be listed until a background clean-up job removes it.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must be a capacity admin. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Each capacity can hold at most 1,000 surge-protection items in total across blocked actors, mission critical actors and detection rules. Documented errors: `InvalidRequest`, `SurgeProtectionItemsLimitExceeded` and `WorkspaceNotFound` (the workspace does not exist or is not on this capacity). A 429 response carries a `Retry-After` header. No preview status is stated.
