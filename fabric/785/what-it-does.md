---
plane: Fabric
spotultra_id: "785"
operation_id: Items_GetPolicySet
capability: policy-sets/policy-set/get
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 785 — Items_GetPolicySet

## Operation

GET `/v1/workspaces/{workspaceId}/policySets/{policySetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the properties of one policy set item in a workspace.

## What it returns or changes

A read-only call. The response is the policy set with the item fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel` and `defaultIdentity`, plus `properties.scope` (its `type`, `Tenant` or `Capacity`, and `id`) and `properties.status` (`Active` or `Inactive`). The listed error code is `ItemNotFound`.

## Who can call it and at what scope

The scope is one policy set item. The caller must have read permissions for the policy set. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. A 429 response carries a `Retry-After` header. No other limitations are stated.
