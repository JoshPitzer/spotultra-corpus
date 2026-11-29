---
plane: Fabric
spotultra_id: "754"
operation_id: SurgeProtection_GetActorAutoDetectionRule
capability: capacities/surge-protection/get-actor-auto-detection-rule
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 754 — SurgeProtection_GetActorAutoDetectionRule

## 1. Confirming a rule change

After lowering a rule's threshold with `fabric/796`, a capacity admin calls `fabric/754` to confirm the new `capacityUnitsConsumptionThresholdPercentage` and `blockDuration`.

## 2. Explaining an automatic block

A workspace owner asks why their workspace was blocked. The admin lists rules with `fabric/753`, reads the matching rule with `fabric/754`, and explains the threshold and block duration.

## 3. Checking a rule before deleting it

Before removing a rule with `fabric/733`, an admin reads it with `fabric/754` to record its settings in the change log.
