---
plane: Fabric
spotultra_id: "787"
operation_id: PolicyRules_Get_Policy_Rule_(beta)
capability: policy-sets/policy-rules/get
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 787 — PolicyRules_Get_Policy_Rule_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns one policy rule from a policy set by its ID.

## What it returns or changes

A read-only call. The response is the rule: `id`, `displayName`, `description`, `policy` (`ItemCreation` or `WorkspaceSettingsEditing`), `conditions` (all must be met; a `Dynamic` condition tests a `targetProperty` with an `AnyOf` or `NoneOf` predicate, a `Static` condition has a boolean `value`), `effects` (such as `Allow`), `createdDateTime`, `lastModifiedDateTime` and `modifiedByUser`. Listed errors are `Unauthorized`, `NotFound` (policy set not found) and `PolicyNotFound` (policy rule not found).

## Who can call it and at what scope

The scope is one policy set. The caller must have read permissions for the policy set. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The policy set item is in Preview. A 429 response carries a `Retry-After` header.
