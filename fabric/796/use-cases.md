---
plane: Fabric
spotultra_id: "796"
operation_id: SurgeProtection_UpdateActorAutoDetectionRule
capability: capacities/surge-protection/update-actor-auto-detection-rule
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 796 — SurgeProtection_UpdateActorAutoDetectionRule

## 1. Tightening a rule

Heavy workspaces still slow the capacity. The admin reads the rule with `fabric/754` and lowers its threshold with `fabric/796`, leaving the block duration as it was.

## 2. Shortening blocks

Indefinite blocks require manual unblocking too often. The admin changes the rule's `blockDuration` to `Hours` with a small `hours` value using `fabric/796`.

## 3. Changing a rule instead of recreating it

`fabric/812` returns a conflict because a rule for `AllWorkspaces` exists. The script finds it with `fabric/753` and applies the new settings with `fabric/796`.
