---
plane: Fabric
spotultra_id: "733"
operation_id: SurgeProtection_DeleteActorAutoDetectionRule
capability: capacities/surge-protection/delete-actor-auto-detection-rule
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 733 — SurgeProtection_DeleteActorAutoDetectionRule

## Operation

DELETE `/v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes an actor auto-detection rule from a Fabric capacity. If it is the only rule, automatic detection is turned off for the capacity.

## What it returns or changes

This operation removes the rule; the 200 response has no body. Existing blocks are not cleared: actors blocked for a number of hours stay blocked until their scheduled expiry, and actors blocked indefinitely stay blocked until an admin unblocks them.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must have administrator permissions on the capacity. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. Documented errors include `InsufficientPermissions` (caller is not a capacity admin), `CapacityNotFound` and `EntityNotFound` (the rule does not exist). No preview status is stated.
