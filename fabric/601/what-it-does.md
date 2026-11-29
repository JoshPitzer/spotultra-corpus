---
plane: Fabric
spotultra_id: "601"
operation_id: CustomPools_UpdateWorkspaceCustomPool
capability: spark/custom-pools/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 601 — CustomPools_UpdateWorkspaceCustomPool

## Operation

PATCH `/v1/workspaces/{workspaceId}/spark/pools/{poolId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the configuration of one existing Spark custom pool in a Fabric workspace. The caller identifies the workspace and the pool by ID, and submits any combination of the pool's properties to change: its name, node family, node size, autoscale settings, or dynamic executor allocation settings.

Unlike creating a pool, every field in the request body is optional here — the caller supplies only the properties that need to change, leaving the rest as they are.

## What it returns or changes

It changes the targeted pool's configuration and returns the updated `CustomPool` object: `id`, `name`, `type`, `nodeFamily`, `nodeSize`, `autoScale` (whether autoscale is enabled and its min/max node counts), and `dynamicExecutorAllocation` (whether it's enabled and its min/max executor counts). If `name` is supplied, it must be 1–64 characters, contain only letters, numbers, dashes, underscores, and spaces, and be unique within the workspace; "Starter Pool" cannot be used.

## Who can call it and at what scope

The change is scoped to the single pool identified by `poolId` within the given workspace — it does not affect any other pool. The caller must have admin workspace role. The required delegated scope is `Workspace.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header. The documented error condition `UnknownError` covers unspecified failures. A supplied pool name must satisfy the length and character constraints and remain unique within the workspace; "Starter Pool" cannot be used as a name. No preview/beta flag is stated.
