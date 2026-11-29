---
plane: Fabric
spotultra_id: "734"
operation_id: SurgeProtection_DeleteBlockedActor
capability: capacities/surge-protection/delete-blocked-actor
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 734 — SurgeProtection_DeleteBlockedActor

## Operation

DELETE `/v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Removes a blocked actor from a Fabric capacity, so that the workspace's background operations are no longer blocked.

## What it returns or changes

This operation deletes the block; the 200 response has no body.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must be a capacity admin. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. The documented error `BlockedActorNotFound` means no blocked actor with that ID exists on the capacity. No preview status is stated.
