---
plane: Fabric
spotultra_id: "751"
operation_id: Activation_GetActiveForCapacity
capability: policy-sets/policy-set/get-active-for-capacity
method: GET
path: /v1/capacities/{capacityId}/policySets/active
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 751 — Activation_GetActiveForCapacity

## Operation

GET `/v1/capacities/{capacityId}/policySets/active` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the policy set that is currently active on a capacity.

## What it returns or changes

A read-only call. The response gives the active policy set's `id`, `displayName`, `description` and `workspaceId`; it does not include the rules. When no policy set is active on the capacity the call fails with `ActivePolicySetNotFoundForCapacity`; `Unauthorized` is returned when the caller's capacity permission is insufficient.

## Who can call it and at what scope

The scope is one capacity. The caller must be an administrator of that capacity. The required delegated scopes are Capacity.ReadWrite.All or Capacity.Read.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. A 429 response carries a `Retry-After` header. No other limitations are stated.
