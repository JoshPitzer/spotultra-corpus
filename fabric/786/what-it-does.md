---
plane: Fabric
spotultra_id: "786"
operation_id: PolicyRules_List_Policy_Rules_(beta)
capability: policy-sets/policy-rules/list
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 786 — PolicyRules_List_Policy_Rules_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the policy rules in a policy set.

## What it returns or changes

A read-only call. The response has a `value` array of rules, each with `id`, `displayName`, `description`, `policy` (`ItemCreation` or `WorkspaceSettingsEditing`), `conditions` (all must be met; a `Dynamic` condition tests a `targetProperty` with an `AnyOf` or `NoneOf` predicate, a `Static` condition has a boolean `value`), `effects` (such as `Allow`), `createdDateTime`, `lastModifiedDateTime` and `modifiedByUser`. It supports pagination with `continuationToken` and `continuationUri`. Listed errors are `Unauthorized` and `NotFound` (policy set not found).

## Who can call it and at what scope

The scope is one policy set. The caller must have read permissions for the policy set. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The policy set item is in Preview. A 429 response carries a `Retry-After` header.
