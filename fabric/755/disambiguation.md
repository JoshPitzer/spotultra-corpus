---
plane: Fabric
spotultra_id: "755"
operation_id: SurgeProtection_ListBlockedActors
capability: capacities/surge-protection/list-blocked-actors
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 755 — SurgeProtection_ListBlockedActors

## Commonly confused with

### Fabric 756 — SurgeProtection_GetBlockedActor

`fabric/756` returns one blocked actor by ID; this operation lists all of them.

Choose Fabric 756 when: you already know the blocked actor ID.

### Fabric 757 — SurgeProtection_ListMissionCriticalActors

`fabric/757` lists mission critical actors, which are shielded from rejection; this operation lists blocked actors, which are always rejected.

Choose Fabric 757 when: you want the protected workspaces.

### Fabric 753 — SurgeProtection_ListActorAutoDetectionRules

`fabric/753` lists the rules that block actors automatically; this operation lists the actors currently blocked.

Choose Fabric 753 when: you want the rules rather than the blocks.
