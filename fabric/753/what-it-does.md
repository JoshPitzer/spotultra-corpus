---
plane: Fabric
spotultra_id: "753"
operation_id: SurgeProtection_ListActorAutoDetectionRules
capability: capacities/surge-protection/list-actor-auto-detection-rules
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 753 — SurgeProtection_ListActorAutoDetectionRules

## Operation

GET `/v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the actor auto-detection rules on a Fabric capacity. A rule automatically blocks actors, such as workspaces, whose capacity unit consumption goes over a set share of the capacity.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array of rules, each with `id`, `actorsSubjectToRule.type` (currently `AllWorkspaces`), `capacityUnitsConsumptionThresholdPercentage` (1 to 100, per actor, as a share of total capacity units over a rolling 24-hour window) and `blockDuration` (`type` `Indefinite`, or `Hours` with an `hours` count). `continuationToken` and `continuationUri` appear when more pages remain.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must have administrator permissions on the capacity. Delegated scopes: Capacity.Read.All or Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The API is paginated. A 429 response carries a `Retry-After` header. Documented errors include `InsufficientPermissions` and `CapacityNotFound`. No preview status is stated.
