---
plane: Fabric
spotultra_id: "149"
operation_id: Items_DeleteAppBackend
capability: apps/app-backends/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 149 — Items_DeleteAppBackend

## Operation

DELETE `/v1/workspaces/{workspaceId}/appBackends/{appBackendId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes one specific AppBackend item from a workspace. AppBackend is a Fabric item type currently in preview. The caller identifies the item to remove using both the workspace ID and the AppBackend's own ID as path parameters; no request body is involved.

## What it returns or changes

The named AppBackend is permanently removed from the workspace. A successful call returns HTTP 200 with no response body. There is no soft-delete or recovery path documented for this operation.

## Who can call it and at what scope

The caller must have write permissions on the specific AppBackend being deleted. The effect is scoped to that single item within the workspace named by `workspaceId`, not tenant-wide. The required delegated scope is `Item.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

The AppBackend item type is currently in preview. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header. Calling this against an AppBackend that doesn't exist returns an `ItemNotFound` error.
