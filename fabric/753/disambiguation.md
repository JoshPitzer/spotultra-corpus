---
plane: Fabric
spotultra_id: "753"
operation_id: SurgeProtection_ListActorAutoDetectionRules
capability: capacities/surge-protection/list-actor-auto-detection-rules
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 753 — SurgeProtection_ListActorAutoDetectionRules

## Commonly confused with

### Fabric 754 — SurgeProtection_GetActorAutoDetectionRule

`fabric/754` returns one rule by ID; this operation lists all rules on the capacity.

Choose Fabric 754 when: you already know the rule ID.

### Fabric 755 — SurgeProtection_ListBlockedActors

`fabric/755` lists actors that are currently blocked; this operation lists the rules that block actors automatically.

Choose Fabric 755 when: you want to see who is blocked, not the rules.

### Fabric 752 — SurgeProtection_GetCapacitySurgeProtection

`fabric/752` returns the capacity-wide surge protection thresholds; this operation lists per-actor detection rules.

Choose Fabric 752 when: you need the capacity's rejection and recovery thresholds.
