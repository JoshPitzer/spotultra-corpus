---
plane: Fabric
spotultra_id: "814"
operation_id: SurgeProtection_CreateMissionCriticalActor
capability: capacities/surge-protection/create-mission-critical-actor
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 814 — SurgeProtection_CreateMissionCriticalActor

## Operation

POST `/v1/capacities/{capacityId}/surgeProtection/missionCriticalActors` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Marks a workspace as mission critical on a Fabric capacity, so its operations are shielded from surge protection rejection.

If the workspace is already mission critical on the capacity, the existing record is returned unchanged with 200; otherwise a new record is created and returned with 201.

## What it returns or changes

This operation adds a mission critical actor. The request needs `actorDetails` with `actorType` `Workspace` and `workspaceId`. The response returns the record with `id` and `actorDetails` (`actorType`, currently `Workspace`, and `workspaceId`).

## Who can call it and at what scope

The call is scoped to one capacity. The caller must be a capacity admin. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Each capacity can hold at most 1,000 surge-protection items in total across blocked actors, mission critical actors and detection rules. Documented errors: `InvalidRequest`, `SurgeProtectionItemsLimitExceeded` and `WorkspaceNotFound` (the workspace does not exist or is not on this capacity). A 429 response carries a `Retry-After` header. No preview status is stated.
