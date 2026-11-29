---
plane: Fabric
spotultra_id: "754"
operation_id: SurgeProtection_GetActorAutoDetectionRule
capability: capacities/surge-protection/get-actor-auto-detection-rule
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 754 — SurgeProtection_GetActorAutoDetectionRule

## Commonly confused with

### Fabric 753 — SurgeProtection_ListActorAutoDetectionRules

`fabric/753` lists all rules on the capacity; this operation returns one rule by ID.

Choose Fabric 753 when: you don't know the rule ID.

### Fabric 796 — SurgeProtection_UpdateActorAutoDetectionRule

`fabric/796` changes a rule's threshold or block duration; this operation only reads the rule.

Choose Fabric 796 when: you want to change the rule.

### Fabric 756 — SurgeProtection_GetBlockedActor

`fabric/756` returns one blocked actor; this operation returns a rule that blocks actors automatically.

Choose Fabric 756 when: you want details of a specific block, not the rule.
