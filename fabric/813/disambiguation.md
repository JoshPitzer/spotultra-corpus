---
plane: Fabric
spotultra_id: "813"
operation_id: SurgeProtection_CreateBlockedActor
capability: capacities/surge-protection/create-blocked-actor
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 813 — SurgeProtection_CreateBlockedActor

## Commonly confused with

### Fabric 812 — SurgeProtection_CreateActorAutoDetectionRule

`fabric/812` creates a rule that blocks workspaces automatically above a consumption threshold; this operation blocks one named workspace now.

Choose Fabric 812 when: you want automatic blocking based on consumption.

### Fabric 814 — SurgeProtection_CreateMissionCriticalActor

`fabric/814` marks a workspace as mission critical so it is shielded from rejection; this operation does the opposite.

Choose Fabric 814 when: you want to protect a workspace.

### Fabric 797 — SurgeProtection_UpdateBlockedActor

`fabric/797` updates the expiration of an existing block by its ID; this operation creates a block, or overwrites the expiration when the workspace is already blocked.

Choose Fabric 797 when: you have the blocked actor ID and only want to change its expiration.
