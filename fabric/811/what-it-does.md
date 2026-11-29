---
plane: Fabric
spotultra_id: "811"
operation_id: PolicySets_Deactivate
capability: policy-sets/admin-policy-sets/deactivate
method: POST
path: /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 811 — PolicySets_Deactivate

## Operation

POST `/v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/deactivate` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deactivates a policy set from the tenant scope as a Fabric administrator, so its rules stop applying across the tenant.

## What it returns or changes

A write call that takes the workspace and policy set IDs in the path and no body. Success returns 200 with no body. Listed errors include `PolicySetIsNotActive`, `PolicySetNotFound` and `PolicySetScopeTypeInvalid` (the policy set's scope is not Tenant).

## Who can call it and at what scope

The effect is tenant-wide. The caller must be a Fabric administrator. The required delegated scope is Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. At most 10 requests per minute. A 429 response carries a `Retry-After` header.
