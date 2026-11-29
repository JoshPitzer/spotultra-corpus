---
plane: Fabric
spotultra_id: "733"
operation_id: SurgeProtection_DeleteActorAutoDetectionRule
capability: capacities/surge-protection/delete-actor-auto-detection-rule
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 733 — SurgeProtection_DeleteActorAutoDetectionRule

## 1. Turning off automatic blocking

A capacity is moving to a quieter workload. The admin lists rules with `fabric/753`, deletes the only one with `fabric/733`, and then reviews `fabric/755` because existing blocks remain in place.

## 2. Releasing actors after removing a rule

After deleting a rule with `fabric/733`, the admin finds indefinitely blocked workspaces with `fabric/755` and removes each block with `fabric/734`.

## 3. Recording a rule before removal

An admin reads the rule with `fabric/754` for the change record and then deletes it with `fabric/733`.
