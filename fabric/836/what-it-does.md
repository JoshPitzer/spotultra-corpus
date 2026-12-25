---
plane: Fabric
spotultra_id: "836"
operation_id: Items_CreatePolicySet
capability: policy-sets/policy-set/create
method: POST
path: /v1/workspaces/{workspaceId}/policySets
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 836 — Items_CreatePolicySet

## Operation

POST `/v1/workspaces/{workspaceId}/policySets` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a policy set item in a workspace, either with a scope or from a definition.

The body needs `displayName` and can take `description` (up to 256 characters) and `folderId`. Use either `creationPayload.scope` (scope `type` `Tenant` or `Capacity`, and an `id`) or `definition` (`format` `Beta` and `parts`), not both.

## What it returns or changes

A write call that adds a policy set item. It is long-running: it returns 201 with the new policy set (the item fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel` and `defaultIdentity`, plus `properties.scope` (its `type`, `Tenant` or `Capacity`, and `id`) and `properties.status` (`Active` or `Inactive`)), or 202 while provisioning is in progress, with operation tracking that ends in the 201 result. Listed errors are `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload` and `WorkspaceItemsLimitExceeded`.

## Who can call it and at what scope

The effect is in one workspace. The caller must have a contributor workspace role. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. The workspace must be on a supported Fabric capacity. A policy set allows at most 50 policies of each type. A 429 response carries a `Retry-After` header. In one development tenant, on 2026-12-23, every create with a `definition` was refused with `UnsupportedItemType`, while creates with `creationPayload.scope` succeeded.
