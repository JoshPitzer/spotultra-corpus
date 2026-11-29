---
plane: Fabric
spotultra_id: "796"
operation_id: SurgeProtection_UpdateActorAutoDetectionRule
capability: capacities/surge-protection/update-actor-auto-detection-rule
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 796 — SurgeProtection_UpdateActorAutoDetectionRule

## Use this when

- I want to raise or lower the consumption threshold of an auto-detection rule.
- I want automatic blocks to last a different number of hours, or indefinitely.
- A rule already exists and I can't create another for the same actors.
