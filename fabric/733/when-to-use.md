---
plane: Fabric
spotultra_id: "733"
operation_id: SurgeProtection_DeleteActorAutoDetectionRule
capability: capacities/surge-protection/delete-actor-auto-detection-rule
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 733 — SurgeProtection_DeleteActorAutoDetectionRule

## Use this when

- I want to stop automatic blocking of workspaces on a capacity.
- I'm replacing a rule and need to remove the old one first.
- I'm cleaning up surge protection settings on a capacity being retired.
