---
plane: Fabric
spotultra_id: "742"
operation_id: PolicyRules_Delete_Policy_Rule_(beta)
capability: policy-sets/policy-rules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 742 — PolicyRules_Delete_Policy_Rule_(beta)

## Operation

DELETE `/v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes one policy rule from a policy set.

## What it returns or changes

A write call that removes the rule identified by `policyRuleId`. Success returns 200 with no body. Listed errors are `Unauthorized`, `NotFound` (policy set not found) and `PolicyNotFound` (policy rule not found).

## Who can call it and at what scope

The scope is one policy set. The caller must have write permissions for the policy set. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The policy set item is in Preview. The spec notes that this operation may become long-running in a future release. A 429 response carries a `Retry-After` header.
