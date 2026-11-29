---
plane: Fabric
spotultra_id: "804"
operation_id: Items_UpdatePolicySet
capability: policy-sets/policy-set/update
method: PATCH
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 804 — Items_UpdatePolicySet

## Operation

PATCH `/v1/workspaces/{workspaceId}/policySets/{policySetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the display name or description of a policy set item.

## What it returns or changes

A write call. The body takes `displayName` (must follow the item naming rules) and `description` (up to 256 characters). It returns 200 with the updated policy set: the item fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel` and `defaultIdentity`, plus `properties.scope` (its `type`, `Tenant` or `Capacity`, and `id`) and `properties.status` (`Active` or `Inactive`). Listed errors are `ItemNotFound` and `InvalidRequest`.

## Who can call it and at what scope

The scope is one policy set item. The caller must have read and write permissions for the policy set. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. A 429 response carries a `Retry-After` header. No other limitations are stated.
