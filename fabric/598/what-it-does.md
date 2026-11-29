---
plane: Fabric
spotultra_id: "598"
operation_id: CustomPools_CreateWorkspaceCustomPool
capability: spark/custom-pools/create
method: POST
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 598 — CustomPools_CreateWorkspaceCustomPool

## Operation

POST `/v1/workspaces/{workspaceId}/spark/pools` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Spark custom pool in a Fabric workspace. The caller supplies the workspace ID and a full pool definition — a name, the node family and size to use, and both autoscale and dynamic executor allocation settings — and the service provisions a new workspace-level pool with that configuration.

The pool name must be unique within the workspace, between 1 and 64 characters, and made up only of letters, numbers, dashes, underscores, and spaces; "Starter Pool" is reserved and cannot be used for a new pool. All fields in the request are required — this is a full definition, not a partial one.

## What it returns or changes

It adds a new custom pool to the workspace and returns the created `CustomPool` object: `id` (its new uuid), `name`, `type` (set to `Workspace` for pools created this way), `nodeFamily`, `nodeSize`, `autoScale` (whether autoscaling is on and its min/max node counts), and `dynamicExecutorAllocation` (whether it's on and its min/max executor counts). The response also includes a `Location` header pointing to the new pool's resource URL.

## Who can call it and at what scope

The new pool is created within the single workspace identified by `workspaceId`. The caller must have admin workspace role. The required delegated scope is `Workspace.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header. The documented error condition `UnknownError` covers unspecified failures. Pool names must satisfy the length and character constraints and be unique within the workspace; "Starter Pool" cannot be used as a new pool's name. No preview/beta flag is stated.
