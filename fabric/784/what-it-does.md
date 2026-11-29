---
plane: Fabric
spotultra_id: "784"
operation_id: Items_ListPolicySets
capability: policy-sets/policy-set/list
method: GET
path: /v1/workspaces/{workspaceId}/policySets
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 784 — Items_ListPolicySets

## Operation

GET `/v1/workspaces/{workspaceId}/policySets` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the policy set items in a workspace, with optional filtering by folder.

## What it returns or changes

A read-only call. The response has a `value` array of policy sets, each with the item fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel` and `defaultIdentity`, plus `properties.scope` (its `type`, `Tenant` or `Capacity`, and `id`) and `properties.status` (`Active` or `Inactive`). It supports pagination with `continuationToken` and `continuationUri`. Query options: `rootFolderId` limits the list to a folder (the workspace is the root otherwise), and `recursive` (default true) controls whether nested folders are included.

## Who can call it and at what scope

Results are scoped to one workspace. The caller must have a viewer workspace role. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. A 429 response carries a `Retry-After` header. The listed error code is `InvalidItemType`.
