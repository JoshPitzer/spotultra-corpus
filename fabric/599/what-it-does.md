---
plane: Fabric
spotultra_id: "599"
operation_id: CustomPools_DeleteWorkspaceCustomPool
capability: spark/custom-pools/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

## Operation

DELETE `/v1/workspaces/{workspaceId}/spark/pools/{poolId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently removes one existing Spark custom pool from a Fabric workspace. The caller identifies the workspace and the pool by ID, and the service deletes that pool's definition. Once deleted, the pool's ID, name, node configuration, autoscale settings, and dynamic executor allocation settings are gone; the pool no longer appears when the workspace's pools are listed.

## What it returns or changes

It removes the targeted custom pool from the workspace. On success it returns 200 OK with no response body — there is no confirmation payload describing what was deleted beyond the success status.

## Who can call it and at what scope

The deletion is scoped to the single pool identified by `poolId` within the given workspace — it does not affect any other pool. The caller must have admin workspace role. The required delegated scope is `Workspace.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header. The documented error condition `UnknownError` covers unspecified failures. Neither the spec nor the cited documentation states what happens to Spark sessions or jobs currently running on the pool at deletion time, or whether the reserved "Starter Pool" can be deleted through this operation. It cannot: the pool list returns the Starter Pool with the all-zeros ID, a delete of that ID answers 200 OK, and the pool remains, unchanged. The answer is therefore not proof that a pool was deleted when the pool is the Starter Pool, and the value-source file records that this operation does not take that record. No preview/beta flag is stated.
