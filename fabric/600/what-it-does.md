---
plane: Fabric
spotultra_id: "600"
operation_id: CustomPools_GetWorkspaceCustomPool
capability: spark/custom-pools/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 600 — CustomPools_GetWorkspaceCustomPool

## Operation

GET `/v1/workspaces/{workspaceId}/spark/pools/{poolId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the current configuration of one specific Spark custom pool in a Fabric workspace. The caller supplies the workspace ID and the pool's own ID, and the service returns that single pool's definition: its name, node family and size, and its autoscale and dynamic executor allocation settings.

This is a targeted lookup of one already-known pool, not a listing of every pool in the workspace.

## What it returns or changes

The response is a single `CustomPool` object: `id`, `name`, `type` (`Workspace`-level or `Capacity`-level), `nodeFamily`, `nodeSize`, `autoScale` (whether autoscale is enabled and its min/max node counts), and `dynamicExecutorAllocation` (whether it's enabled and its min/max executor counts). Nothing is changed by calling this operation.

## Who can call it and at what scope

The result is scoped to the single pool identified by `poolId` within the given workspace — it does not report on any other pool. The caller must have viewer or higher workspace role. The required delegated scopes are `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header. The documented error condition `UnknownError` covers unspecified failures. No preview/beta flag is stated. The response is a single object, not a paginated list.
