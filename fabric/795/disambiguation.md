---
plane: Fabric
spotultra_id: "795"
operation_id: SurgeProtection_UpdateCapacitySurgeProtection
capability: capacities/surge-protection/update
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 795 — SurgeProtection_UpdateCapacitySurgeProtection

## Commonly confused with

### Fabric 752 — SurgeProtection_GetCapacitySurgeProtection

`fabric/752` reads the surge protection configuration; this operation changes it.

Choose Fabric 752 when: you only want to see the current settings.

### Fabric 812 — SurgeProtection_CreateActorAutoDetectionRule

`fabric/812` creates a rule that automatically blocks workspaces using too much of the capacity; this operation sets capacity-wide thresholds for rejecting background operations.

Choose Fabric 812 when: you want per-workspace automatic blocking.

### Fabric 813 — SurgeProtection_CreateBlockedActor

`fabric/813` blocks one specific workspace's background operations regardless of utilization; this operation sets thresholds for the whole capacity.

Choose Fabric 813 when: you want to block a particular workspace.

### Fabric 794 — Capacities_UpdateOverageConfiguration

`fabric/794` changes the capacity's overage configuration; this operation changes surge protection.

Choose Fabric 794 when: you are configuring overage, not background rejection.
