---
plane: Fabric
spotultra_id: "749"
operation_id: PolicySets_Get_Active_(beta)
capability: policy-sets/admin-policy-sets/get-active
method: GET
path: /v1/admin/policySets/active?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 749 — PolicySets_Get_Active_(beta)

## Operation

GET `/v1/admin/policySets/active?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the policy set that is currently active on the tenant scope, together with its policy rules, for a Fabric administrator.

## What it returns or changes

A read-only call. The response gives the active policy set's `id`, `displayName`, `description` and `workspaceId`, and a `policyRules` array. Each rule has its `id`, `displayName`, `description`, `policy` (`ItemCreation` or `WorkspaceSettingsEditing`), `conditions` (all must be met), `effects`, `createdDateTime`, `lastModifiedDateTime` and `modifiedByUser`. When no policy set is active on the tenant scope the call fails with `PolicySetNotFound`.

## Who can call it and at what scope

The scope is the whole tenant. The caller must be a Fabric administrator. The required delegated scope is Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The policy set item is in Preview. The endpoint allows at most 10 requests per minute. A 429 response carries a `Retry-After` header.
