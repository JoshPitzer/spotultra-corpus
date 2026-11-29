---
plane: Fabric
spotultra_id: "758"
operation_id: SurgeProtection_GetMissionCriticalActor
capability: capacities/surge-protection/get-mission-critical-actor
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 758 — SurgeProtection_GetMissionCriticalActor

## Use this when

- I have a mission critical actor ID and want to see which workspace it is.
- I want to confirm a workspace was added as mission critical.
- I'm checking an entry before removing it.
