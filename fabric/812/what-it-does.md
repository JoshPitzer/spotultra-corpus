---
plane: Fabric
spotultra_id: "812"
operation_id: SurgeProtection_CreateActorAutoDetectionRule
capability: capacities/surge-protection/create-actor-auto-detection-rule
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 812 — SurgeProtection_CreateActorAutoDetectionRule

## Operation

POST `/v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates an actor auto-detection rule on a Fabric capacity, so that actors, such as workspaces, whose capacity unit consumption goes over a set share of the capacity are blocked automatically.

## What it returns or changes

This operation adds a rule to the capacity. The request needs `actorsSubjectToRule` (`type`, currently `AllWorkspaces`), `capacityUnitsConsumptionThresholdPercentage` (1 to 100, per actor over a rolling 24-hour window) and `blockDuration` (`Indefinite`, or `Hours` with an `hours` count of at least 1). The 201 response returns the new rule with its `id`.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must have administrator permissions on the capacity. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

If a rule for the same actors already exists, the call returns a conflict (`ActorAutoDetectionRuleAlreadyExists`). Other documented errors: `InvalidParameter` (threshold out of range or invalid block duration), `InsufficientPermissions`, `CapacityNotFound` and `InvalidCapacitySKU` (the capacity is not a Fabric SKU). A 429 response carries a `Retry-After` header. No preview status is stated.
