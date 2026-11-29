---
plane: Fabric
spotultra_id: "735"
operation_id: SurgeProtection_DeleteMissionCriticalActor
capability: capacities/surge-protection/delete-mission-critical-actor
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 735 — SurgeProtection_DeleteMissionCriticalActor

## Use this when

- A workspace no longer needs to be exempt from surge protection.
- I'm cleaning up protection entries for retired workspaces.
- I'm making room under the 1,000-item surge protection limit.
