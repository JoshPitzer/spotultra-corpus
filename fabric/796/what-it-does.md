---
plane: Fabric
spotultra_id: "796"
operation_id: SurgeProtection_UpdateActorAutoDetectionRule
capability: capacities/surge-protection/update-actor-auto-detection-rule
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 796 — SurgeProtection_UpdateActorAutoDetectionRule

## Operation

PATCH `/v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates an actor auto-detection rule on a Fabric capacity: its per-actor consumption threshold, its block duration, or both.

Only `capacityUnitsConsumptionThresholdPercentage` and `blockDuration` can be changed; the actors subject to the rule are fixed at creation. Omitted properties stay unchanged, and a supplied `blockDuration` replaces the whole block-duration setting.

## What it returns or changes

This operation changes the rule. The 200 response returns the updated rule with `id`, `actorsSubjectToRule.type` (currently `AllWorkspaces`), `capacityUnitsConsumptionThresholdPercentage` (1 to 100, per actor, as a share of total capacity units over a rolling 24-hour window) and `blockDuration` (`type` `Indefinite`, or `Hours` with an `hours` count).

## Who can call it and at what scope

The call is scoped to one capacity. The caller must have administrator permissions on the capacity. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. Documented errors include `InvalidParameter` (threshold out of range or invalid block duration), `InsufficientPermissions`, `CapacityNotFound` and `EntityNotFound`. No preview status is stated.
