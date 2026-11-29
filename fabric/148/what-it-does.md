---
plane: Fabric
spotultra_id: "148"
operation_id: Items_CreateAppBackend
capability: apps/app-backends/create
method: POST
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 148 — Items_CreateAppBackend

## Operation

POST `/v1/workspaces/{workspaceId}/appBackends` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new AppBackend item in the specified workspace. AppBackend is a Fabric item type currently in preview. The caller supplies a display name for the new item and, optionally, a description, a target folder, and sensitivity label settings. Because this operation supports long-running operations, provisioning may complete immediately or continue asynchronously after the call returns.

## What it returns or changes

A new AppBackend item is added to the workspace named by the `workspaceId` path parameter. On immediate success the response is the created `AppBackend` object, including its generated `id`, `displayName`, `description`, `type`, and `workspaceId`. When provisioning is still in progress, the response instead carries `Location` and `x-ms-operation-id` headers for tracking completion, plus a `Retry-After` header. The optional `folderId` places the new item in a specific folder instead of the workspace root, and the optional `sensitivityLabelSettings` applies a sensitivity label to the new item at creation time.

## Who can call it and at what scope

The caller must hold at least a contributor role on the workspace. The effect — a new item — is scoped to the single workspace named in the `workspaceId` path parameter, not tenant-wide. The required delegated scope is `Item.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

The AppBackend item type is currently in preview. The target workspace must be on a supported Fabric capacity, or creation fails. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header. A display name that duplicates an existing item, an invalid payload, or a workspace already at its item limit each produce a distinct documented error.
