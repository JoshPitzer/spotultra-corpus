---
plane: Fabric
spotultra_id: "841"
operation_id: PolicyRules_Replace_Policy_Rules_By_Policy_(beta)
capability: policy-sets/policy-rules/replace-by-policy
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/replaceByPolicy?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 841 — PolicyRules_Replace_Policy_Rules_By_Policy_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/replaceByPolicy?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Replaces all policy rules for one policy in a policy set with the list supplied.

The body names the `policy` (`ItemCreation` or `WorkspaceSettingsEditing`) and `policyRules`, each with `displayName`, `description`, `conditions` and `effects`. Every existing rule of that policy is overwritten, so the list must contain all rules to keep.

## What it returns or changes

A write call. It is long-running: it returns 200 with the resulting rules as a `value` list (each with `id`, `displayName`, `description`, `policy` (`ItemCreation` or `WorkspaceSettingsEditing`), `conditions` (all must be met; a `Dynamic` condition tests a `targetProperty` with an `AnyOf` or `NoneOf` predicate, a `Static` condition has a boolean `value`), `effects` (such as `Allow`), `createdDateTime`, `lastModifiedDateTime` and `modifiedByUser`), or 202 with operation tracking that ends in the 200 result. Listed errors include `Unauthorized`, `NotFound` and `PropertyCannotBeNullOrEmpty`. Validation errors include `UnsupportedPolicyForScope` (the policy is not supported for the policy set's scope), `InvalidConditionCombination`, `DuplicateConditionTargetProperty`, minimum and maximum length or count errors, and `UnsupportedPropertyValue`.

## Who can call it and at what scope

The scope is one policy set. The caller must have write permissions for the policy set. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The policy set item is in Preview. A policy set allows at most 50 policy rules for each policy. A 429 response carries a `Retry-After` header.
