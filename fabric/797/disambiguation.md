---
plane: Fabric
spotultra_id: "797"
operation_id: SurgeProtection_UpdateBlockedActor
capability: capacities/surge-protection/update-blocked-actor
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 797 — SurgeProtection_UpdateBlockedActor

## Commonly confused with

### Fabric 813 — SurgeProtection_CreateBlockedActor

`fabric/813` creates a block for a workspace, or overwrites its expiration when one exists; this operation changes an existing block by its ID.

Choose Fabric 813 when: you start from a workspace ID rather than a blocked actor ID.

### Fabric 734 — SurgeProtection_DeleteBlockedActor

`fabric/734` removes the block now; this operation changes when it ends.

Choose Fabric 734 when: you want to unblock immediately.

### Fabric 796 — SurgeProtection_UpdateActorAutoDetectionRule

`fabric/796` changes the block duration of an auto-detection rule for future blocks; this operation changes one existing block.

Choose Fabric 796 when: you want to change how long automatic blocks last.
