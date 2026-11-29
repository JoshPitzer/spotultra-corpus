---
plane: Fabric
spotultra_id: "796"
operation_id: SurgeProtection_UpdateActorAutoDetectionRule
capability: capacities/surge-protection/update-actor-auto-detection-rule
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 796 — SurgeProtection_UpdateActorAutoDetectionRule

## Commonly confused with

### Fabric 812 — SurgeProtection_CreateActorAutoDetectionRule

`fabric/812` creates a new rule; this operation changes an existing one.

Choose Fabric 812 when: no rule exists yet for the actors.

### Fabric 733 — SurgeProtection_DeleteActorAutoDetectionRule

`fabric/733` deletes a rule; this operation keeps it and changes its settings.

Choose Fabric 733 when: you want to stop automatic blocking under this rule.

### Fabric 797 — SurgeProtection_UpdateBlockedActor

`fabric/797` changes the expiration of one existing block; this operation changes the rule that creates future blocks.

Choose Fabric 797 when: you want to change when a particular blocked actor is released.
