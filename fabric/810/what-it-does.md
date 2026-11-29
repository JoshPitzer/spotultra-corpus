---
plane: Fabric
spotultra_id: "810"
operation_id: PolicySets_Activate
capability: policy-sets/admin-policy-sets/activate
method: POST
path: /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/activate
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 810 — PolicySets_Activate

## Operation

POST `/v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/activate` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Activates a policy set on the tenant scope as a Fabric administrator, making its rules apply across the tenant. The policy set must have the `Tenant` scope.

## What it returns or changes

A write call. Optional query `allowReplace`: when true, an already active tenant policy set is replaced; it defaults to false. Success returns 200 with no body. Listed errors include `PolicySetActivationConflict` (another policy set is already active), `PolicySetIsAlreadyActive`, `PolicySetNotFound` and `PolicySetScopeTypeInvalid` (the policy set's scope is not Tenant).

## Who can call it and at what scope

The effect is tenant-wide. The caller must be a Fabric administrator. The required delegated scope is Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. At most 10 requests per minute. Only one policy set can be active on a scope. A 429 response carries a `Retry-After` header.
