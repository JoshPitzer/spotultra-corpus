---
plane: Fabric
spotultra_id: "734"
operation_id: SurgeProtection_DeleteBlockedActor
capability: capacities/surge-protection/delete-blocked-actor
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 734 — SurgeProtection_DeleteBlockedActor

## Commonly confused with

### Fabric 797 — SurgeProtection_UpdateBlockedActor

`fabric/797` keeps the block and changes when it expires; this operation removes it now.

Choose Fabric 797 when: you want the block to end later rather than now.

### Fabric 733 — SurgeProtection_DeleteActorAutoDetectionRule

`fabric/733` deletes an auto-detection rule but leaves its existing blocks; this operation removes one block.

Choose Fabric 733 when: you want to stop future automatic blocking.

### Fabric 735 — SurgeProtection_DeleteMissionCriticalActor

`fabric/735` removes a workspace's mission critical status; this operation removes a block.

Choose Fabric 735 when: the workspace is mission critical, not blocked.
