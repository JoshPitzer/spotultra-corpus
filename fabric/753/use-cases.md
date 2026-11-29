---
plane: Fabric
spotultra_id: "753"
operation_id: SurgeProtection_ListActorAutoDetectionRules
capability: capacities/surge-protection/list-actor-auto-detection-rules
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 753 — SurgeProtection_ListActorAutoDetectionRules

## 1. Checking before creating a rule

Creating a second rule for the same actors returns a conflict. A capacity admin first calls `fabric/753`; if a rule for `AllWorkspaces` already exists, they adjust it with `fabric/796` instead of calling `fabric/812`.

## 2. Auditing automatic blocking

An administrator reviews each managed capacity with `fabric/753`, recording the threshold percentage and block duration of every rule.

## 3. Finding a rule to remove

A team decides to stop automatic blocking. The admin lists rules with `fabric/753` and deletes the rule with `fabric/733` using its `id`.
