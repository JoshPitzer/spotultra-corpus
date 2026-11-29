---
plane: Fabric
spotultra_id: "758"
operation_id: SurgeProtection_GetMissionCriticalActor
capability: capacities/surge-protection/get-mission-critical-actor
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 758 — SurgeProtection_GetMissionCriticalActor

## 1. Confirming new protection

After calling `fabric/814`, a script reads the returned `id` with `fabric/758` to confirm the workspace is listed as mission critical.

## 2. Checking before removal

Before calling `fabric/735`, the admin reads the entry with `fabric/758` to make sure it is the right workspace.

## 3. Resolving an ID from a log

A change log records only a mission critical actor ID. The admin calls `fabric/758` to find the `workspaceId` it refers to.
