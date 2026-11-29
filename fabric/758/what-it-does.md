---
plane: Fabric
spotultra_id: "758"
operation_id: SurgeProtection_GetMissionCriticalActor
capability: capacities/surge-protection/get-mission-critical-actor
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 758 — SurgeProtection_GetMissionCriticalActor

## Operation

GET `/v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets one mission critical actor on a Fabric capacity: a workspace whose operations are shielded from surge protection rejection.

## What it returns or changes

This is a read operation and changes nothing. The 200 response is the mission critical actor, with `id` and `actorDetails` (`actorType`, currently `Workspace`, and `workspaceId`).

## Who can call it and at what scope

The call is scoped to one capacity. The caller must be a capacity admin. Delegated scopes: Capacity.Read.All or Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. The documented error `MissionCriticalActorNotFound` means no mission critical actor with that ID exists on the capacity. No preview status is stated.
