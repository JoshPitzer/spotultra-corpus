---
plane: Fabric
spotultra_id: "151"
operation_id: Items_UpdateAppBackend
capability: apps/app-backends/update
method: PATCH
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 151 — Items_UpdateAppBackend

## Operation

PATCH `/v1/workspaces/{workspaceId}/appBackends/{appBackendId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one specific, already-existing AppBackend item. AppBackend is a Fabric item type currently in preview. The caller identifies the item using the workspace ID and the AppBackend's own ID as path parameters, and supplies a new display name and/or description in the request body; only the fields included are changed.

## What it returns or changes

The named AppBackend's `displayName` and/or `description` are updated in place; its ID, workspace, and type stay the same. The response is the updated `AppBackend` object reflecting the new values.

## Who can call it and at what scope

The caller must have read and write permissions on the specific AppBackend being updated. The effect is scoped to that single item within the workspace named by `workspaceId`, not tenant-wide. The required delegated scope is `Item.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

The AppBackend item type is currently in preview. The new display name is subject to the same constraints as at creation: it can't exceed 91 characters, can't use certain special characters, can't end with a period or space, and can't be a reserved name. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header. Calling this against an AppBackend that doesn't exist returns `ItemNotFound`; an invalid payload returns `InvalidRequest`.
