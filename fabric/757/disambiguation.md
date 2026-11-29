---
plane: Fabric
spotultra_id: "757"
operation_id: SurgeProtection_ListMissionCriticalActors
capability: capacities/surge-protection/list-mission-critical-actors
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 757 — SurgeProtection_ListMissionCriticalActors

## Commonly confused with

### Fabric 758 — SurgeProtection_GetMissionCriticalActor

`fabric/758` returns one mission critical actor by ID; this operation lists all of them.

Choose Fabric 758 when: you already know the ID.

### Fabric 755 — SurgeProtection_ListBlockedActors

`fabric/755` lists blocked actors, whose background operations are always rejected; this operation lists shielded actors.

Choose Fabric 755 when: you want the blocked workspaces.

### Fabric 814 — SurgeProtection_CreateMissionCriticalActor

`fabric/814` marks a workspace as mission critical; this operation only lists them.

Choose Fabric 814 when: you want to add protection.
