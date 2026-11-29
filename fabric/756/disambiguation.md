---
plane: Fabric
spotultra_id: "756"
operation_id: SurgeProtection_GetBlockedActor
capability: capacities/surge-protection/get-blocked-actor
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 756 — SurgeProtection_GetBlockedActor

## Commonly confused with

### Fabric 755 — SurgeProtection_ListBlockedActors

`fabric/755` lists all blocked actors; this operation returns one by ID.

Choose Fabric 755 when: you don't know the blocked actor ID.

### Fabric 797 — SurgeProtection_UpdateBlockedActor

`fabric/797` changes a block's expiration; this operation only reads it.

Choose Fabric 797 when: you want to change when the block ends.

### Fabric 758 — SurgeProtection_GetMissionCriticalActor

`fabric/758` returns a mission critical actor, which is shielded from rejection; this operation returns a blocked actor.

Choose Fabric 758 when: you are looking at a protected workspace.
