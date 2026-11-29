---
plane: Fabric
spotultra_id: "838"
operation_id: Activation_Deactivate
capability: policy-sets/policy-set/deactivate
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 838 — Activation_Deactivate

## Operation

POST `/v1/workspaces/{workspaceId}/policySets/{policySetId}/deactivate` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deactivates a policy set from a scope so its rules stop applying there.

## What it returns or changes

A write call. The body carries `scopeType` (`Capacity` or `Tenant`); the spec gives no capacity ID field for this request. Success returns 200 with no body. Listed errors include `PolicySetNotActiveOnScope`, `InvalidActivationScope`, `NotFound`, `Unauthorized`, `PropertyCannotBeNullOrEmpty` and `UnsupportedPropertyValue`.

## Who can call it and at what scope

The caller must have read permissions for the policy set; for the Capacity scope the caller must also be a capacity admin. Delegated scopes are Item.Read.All or Item.ReadWrite.All, plus Capacity.ReadWrite.All for the Capacity scope. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. Only one policy set can be active on a scope. A 429 response carries a `Retry-After` header.
