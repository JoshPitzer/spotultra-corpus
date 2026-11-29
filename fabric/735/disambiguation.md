---
plane: Fabric
spotultra_id: "735"
operation_id: SurgeProtection_DeleteMissionCriticalActor
capability: capacities/surge-protection/delete-mission-critical-actor
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 735 — SurgeProtection_DeleteMissionCriticalActor

## Commonly confused with

### Fabric 734 — SurgeProtection_DeleteBlockedActor

`fabric/734` removes a block; this operation removes mission critical protection.

Choose Fabric 734 when: the workspace is blocked, not protected.

### Fabric 814 — SurgeProtection_CreateMissionCriticalActor

`fabric/814` adds mission critical status; this operation removes it.

Choose Fabric 814 when: you want to protect a workspace.

### Fabric 733 — SurgeProtection_DeleteActorAutoDetectionRule

`fabric/733` deletes an auto-detection rule; this operation deletes a mission critical entry.

Choose Fabric 733 when: you want to stop automatic blocking.
