---
plane: Fabric
spotultra_id: "150"
operation_id: Items_GetAppBackend
capability: apps/app-backends/get
method: GET
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 150 — Items_GetAppBackend

## Operation

GET `/v1/workspaces/{workspaceId}/appBackends/{appBackendId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the properties of one specific AppBackend item. AppBackend is a Fabric item type currently in preview. The caller identifies the item using both the workspace ID and the AppBackend's own ID as path parameters, and gets back that single item's current properties.

## What it returns or changes

Nothing is changed. The response is a single `AppBackend` object with `id`, `displayName`, `description`, `type`, and `workspaceId`, plus (when set) `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.

## Who can call it and at what scope

The caller must have read permissions on the specific AppBackend being retrieved. Results are scoped to that single item within the workspace named by `workspaceId`, not tenant-wide. The required delegated scope is `Item.Read.All` or `Item.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

The AppBackend item type is currently in preview. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header. Calling this against an AppBackend that doesn't exist returns an `ItemNotFound` error.
