---
plane: Fabric
spotultra_id: "754"
operation_id: SurgeProtection_GetActorAutoDetectionRule
capability: capacities/surge-protection/get-actor-auto-detection-rule
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 754 — SurgeProtection_GetActorAutoDetectionRule

## Operation

GET `/v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets one actor auto-detection rule on a Fabric capacity: the per-actor consumption threshold that triggers automatic blocking, which actors it applies to, and how long a block lasts.

## What it returns or changes

This is a read operation and changes nothing. The 200 response is the rule, with `id`, `actorsSubjectToRule.type` (currently `AllWorkspaces`), `capacityUnitsConsumptionThresholdPercentage` (1 to 100, per actor, as a share of total capacity units over a rolling 24-hour window) and `blockDuration` (`type` `Indefinite`, or `Hours` with an `hours` count).

## Who can call it and at what scope

The call is scoped to one capacity. The caller must have administrator permissions on the capacity. Delegated scopes: Capacity.Read.All or Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. Documented errors include `InsufficientPermissions` (caller is not a capacity admin), `CapacityNotFound` and `EntityNotFound` (the rule does not exist). No preview status is stated.
