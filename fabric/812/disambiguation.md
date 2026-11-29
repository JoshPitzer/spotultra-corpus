---
plane: Fabric
spotultra_id: "812"
operation_id: SurgeProtection_CreateActorAutoDetectionRule
capability: capacities/surge-protection/create-actor-auto-detection-rule
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 812 — SurgeProtection_CreateActorAutoDetectionRule

## Commonly confused with

### Fabric 813 — SurgeProtection_CreateBlockedActor

`fabric/813` blocks one named workspace right away; this operation creates a rule that blocks workspaces automatically when they go over a threshold.

Choose Fabric 813 when: you want to block a specific workspace now.

### Fabric 796 — SurgeProtection_UpdateActorAutoDetectionRule

`fabric/796` changes an existing rule; this operation creates one and fails with a conflict if a rule for the same actors exists.

Choose Fabric 796 when: a rule already exists.

### Fabric 795 — SurgeProtection_UpdateCapacitySurgeProtection

`fabric/795` sets capacity-wide thresholds for rejecting background operations; this operation sets a per-actor threshold for blocking.

Choose Fabric 795 when: you want to protect the capacity as a whole.
