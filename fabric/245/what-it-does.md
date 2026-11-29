---
plane: Fabric
spotultra_id: "245"
operation_id: Items_DeleteEnvironment
capability: spark/environment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 245 — Items_DeleteEnvironment

## Operation

DELETE `/v1/workspaces/{workspaceId}/environments/{environmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific environment, identified by its workspace ID and environment ID. By default, or when `hardDelete` is set to `false`, the item is soft-deleted if the item type supports soft deletion; when `hardDelete` is set to `true`, the item is permanently deleted and cannot be recovered.

## What it returns or changes

The response is `200 OK` with no response body when the deletion completes successfully. This operation removes the named environment item from the workspace: soft-deleted by default (recoverable, if the soft-deletion feature is available and enabled), or permanently and irrecoverably removed when `hardDelete=true` is specified.

## Who can call it and at what scope

The effect is scoped to the single named environment within its workspace, not tenant-wide. The caller must have *write* permissions for that environment. The required delegated scopes are Environment.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common error codes include `ItemNotFound` (the requested item was not found), `InsufficientWorkspaceRole` (user doesn't have sufficient workspace role), `FeatureNotAvailable` (the soft deletion feature isn't available), `UnsupportedItemType` (soft deletion isn't supported by the requested item type), `TenantSwitchDisabled` (soft deletion is disabled by the tenant admin), `InvalidTargetItemStateForSoftDeletion` (the item is in an invalid state for soft deletion), and `InvalidParentItemStateForSoftDeletion` (the item's parent item isn't in an Active state).
