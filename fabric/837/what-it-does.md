---
plane: Fabric
spotultra_id: "837"
operation_id: Activation_Activate
capability: policy-sets/policy-set/activate
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/activate
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 837 — Activation_Activate

## Operation

POST `/v1/workspaces/{workspaceId}/policySets/{policySetId}/activate` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Activates a policy set on a scope so its rules start applying there.

The body's `scopeType` selects the scope (`Capacity` or `Tenant`); for `Capacity` it also needs `capacityId`. The scope must match the policy set's own scope type. Optional query `allowReplace` (default false) lets it replace a policy set already active on that scope.

## What it returns or changes

A write call. Success returns 200 with no body. Listed errors include `PolicySetActivationConflict` (another policy set is already active on the scope), `InvalidActivationScope` (scope type does not match the policy set), `NotFound`, `Unauthorized`, `PropertyCannotBeDefault`, `PropertyCannotBeNullOrEmpty` and `UnsupportedPropertyValue`.

## Who can call it and at what scope

The caller must have read permissions for the policy set; for the Capacity scope the caller must also be a capacity admin. Delegated scopes are Item.Read.All or Item.ReadWrite.All, plus Capacity.ReadWrite.All for the Capacity scope. The spec gives no extra requirements for other scopes. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. Only one policy set can be active on a scope. A 429 response carries a `Retry-After` header.
