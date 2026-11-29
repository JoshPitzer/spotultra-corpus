---
plane: Fabric
spotultra_id: "733"
operation_id: SurgeProtection_DeleteActorAutoDetectionRule
capability: capacities/surge-protection/delete-actor-auto-detection-rule
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 733 — SurgeProtection_DeleteActorAutoDetectionRule

## Commonly confused with

### Fabric 734 — SurgeProtection_DeleteBlockedActor

`fabric/734` removes a block on one actor; this operation removes a rule and does not clear existing blocks.

Choose Fabric 734 when: you want to unblock a workspace.

### Fabric 796 — SurgeProtection_UpdateActorAutoDetectionRule

`fabric/796` keeps the rule and changes its threshold or block duration.

Choose Fabric 796 when: you want to adjust the rule rather than remove it.

### Fabric 795 — SurgeProtection_UpdateCapacitySurgeProtection

`fabric/795` with `state` `Disabled` turns off capacity-wide surge protection thresholds; this operation removes a per-actor detection rule.

Choose Fabric 795 when: you want to turn off capacity-wide rejection of background operations.
