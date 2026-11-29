---
plane: Fabric
spotultra_id: "735"
operation_id: SurgeProtection_DeleteMissionCriticalActor
capability: capacities/surge-protection/delete-mission-critical-actor
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 735 — SurgeProtection_DeleteMissionCriticalActor

## Operation

DELETE `/v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Removes a mission critical actor from a Fabric capacity, so that the workspace's operations are no longer shielded from surge protection rejection.

## What it returns or changes

This operation deletes the mission critical record; the 200 response has no body.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must be a capacity admin. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. The documented error `MissionCriticalActorNotFound` means no mission critical actor with that ID exists on the capacity. No preview status is stated.
