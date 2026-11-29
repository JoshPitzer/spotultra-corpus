---
plane: Fabric
spotultra_id: "735"
operation_id: SurgeProtection_DeleteMissionCriticalActor
capability: capacities/surge-protection/delete-mission-critical-actor
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 735 — SurgeProtection_DeleteMissionCriticalActor

## 1. Retiring a project

A project workspace is being retired. The admin finds it with `fabric/757` and removes its protection with `fabric/735`.

## 2. Cleaning up stale entries

A periodic review lists protected workspaces with `fabric/757`, checks each with `fabric/758`, and removes entries for workspaces that moved to another capacity with `fabric/735`.

## 3. Freeing space under the item limit

Creating a block fails with `SurgeProtectionItemsLimitExceeded`. The admin removes unneeded mission critical entries with `fabric/735` and retries `fabric/813`.
