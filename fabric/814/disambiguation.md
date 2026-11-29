---
plane: Fabric
spotultra_id: "814"
operation_id: SurgeProtection_CreateMissionCriticalActor
capability: capacities/surge-protection/create-mission-critical-actor
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 814 — SurgeProtection_CreateMissionCriticalActor

## Commonly confused with

### Fabric 813 — SurgeProtection_CreateBlockedActor

`fabric/813` blocks a workspace's background operations; this operation shields a workspace from rejection.

Choose Fabric 813 when: you want to stop a workspace, not protect it.

### Fabric 735 — SurgeProtection_DeleteMissionCriticalActor

`fabric/735` removes mission critical status; this operation adds it.

Choose Fabric 735 when: you want to remove the protection.

### Fabric 757 — SurgeProtection_ListMissionCriticalActors

`fabric/757` lists mission critical actors; this operation adds one.

Choose Fabric 757 when: you only want to see which workspaces are protected.
