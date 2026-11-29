---
plane: Fabric
spotultra_id: "757"
operation_id: SurgeProtection_ListMissionCriticalActors
capability: capacities/surge-protection/list-mission-critical-actors
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 757 — SurgeProtection_ListMissionCriticalActors

## Operation

GET `/v1/capacities/{capacityId}/surgeProtection/missionCriticalActors` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the mission critical actors on a Fabric capacity: the workspaces whose operations are shielded from surge protection rejection.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array of mission critical actors, each with `id` and `actorDetails` (`actorType`, currently `Workspace`, and `workspaceId`). `continuationToken` and `continuationUri` appear when more pages remain.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must be a capacity admin. Delegated scopes: Capacity.Read.All or Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The API is paginated. A 429 response carries a `Retry-After` header. The documented error `InvalidContinuationToken` means the continuation token is invalid or expired. No preview status is stated.
