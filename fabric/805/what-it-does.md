---
plane: Fabric
spotultra_id: "805"
operation_id: PolicyRules_Update_Policy_Rule_(beta)
capability: policy-sets/policy-rules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 805 — PolicyRules_Update_Policy_Rule_(beta)

## Operation

PATCH `/v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates a policy rule's display name, description or conditions.

Supplying `conditions` overwrites all of the rule's existing conditions.

## What it returns or changes

A write call. The body can take `displayName`, `description` and `conditions`. It returns 200 with the updated rule: `id`, `displayName`, `description`, `policy` (`ItemCreation` or `WorkspaceSettingsEditing`), `conditions` (all must be met; a `Dynamic` condition tests a `targetProperty` with an `AnyOf` or `NoneOf` predicate, a `Static` condition has a boolean `value`), `effects` (such as `Allow`), `createdDateTime`, `lastModifiedDateTime` and `modifiedByUser`. Listed errors include `Unauthorized`, `NotFound` and `PropertyCannotBeNullOrEmpty`. Validation errors include `UnsupportedPolicyForScope` (the policy is not supported for the policy set's scope), `InvalidConditionCombination`, `DuplicateConditionTargetProperty`, minimum and maximum length or count errors, and `UnsupportedPropertyValue`.

## Who can call it and at what scope

The scope is one policy set. The caller must have read and write permissions for the policy set. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The policy set item is in Preview. The spec notes that this operation may become long-running in a future release. A 429 response carries a `Retry-After` header.
