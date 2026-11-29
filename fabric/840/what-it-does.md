---
plane: Fabric
spotultra_id: "840"
operation_id: PolicyRules_Create_Policy_Rule_(beta)
capability: policy-sets/policy-rules/create
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 840 — PolicyRules_Create_Policy_Rule_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a policy rule in a policy set.

The body needs `displayName`, `policy` (`ItemCreation` or `WorkspaceSettingsEditing`), `conditions` and `effects`, and can take `description`.

## What it returns or changes

A write call that adds one rule. It is long-running: it returns 201 with the new rule (`id`, `displayName`, `description`, `policy` (`ItemCreation` or `WorkspaceSettingsEditing`), `conditions` (all must be met; a `Dynamic` condition tests a `targetProperty` with an `AnyOf` or `NoneOf` predicate, a `Static` condition has a boolean `value`), `effects` (such as `Allow`), `createdDateTime`, `lastModifiedDateTime` and `modifiedByUser`), or 202 with operation tracking that ends in the 201 result. Listed errors include `Unauthorized`, `NotFound` (policy set not found) and `PropertyCannotBeNullOrEmpty`. Validation errors include `UnsupportedPolicyForScope` (the policy is not supported for the policy set's scope), `InvalidConditionCombination`, `DuplicateConditionTargetProperty`, minimum and maximum length or count errors, and `UnsupportedPropertyValue`.

## Who can call it and at what scope

The scope is one policy set. The caller must have write permissions for the policy set. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The policy set item is in Preview. A 429 response carries a `Retry-After` header.
