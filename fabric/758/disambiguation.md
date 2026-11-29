---
plane: Fabric
spotultra_id: "758"
operation_id: SurgeProtection_GetMissionCriticalActor
capability: capacities/surge-protection/get-mission-critical-actor
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 758 — SurgeProtection_GetMissionCriticalActor

## Commonly confused with

### Fabric 757 — SurgeProtection_ListMissionCriticalActors

`fabric/757` lists all mission critical actors; this operation returns one by ID.

Choose Fabric 757 when: you don't know the ID.

### Fabric 756 — SurgeProtection_GetBlockedActor

`fabric/756` returns a blocked actor; this operation returns a shielded one.

Choose Fabric 756 when: you are looking at a blocked workspace.

### Fabric 735 — SurgeProtection_DeleteMissionCriticalActor

`fabric/735` removes mission critical status; this operation only reads it.

Choose Fabric 735 when: you want to remove the protection.
