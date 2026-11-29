---
plane: Fabric
spotultra_id: "654"
operation_id: Items_DeleteWarehouseSnapshot
capability: warehouse/warehouse-snapshot/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 654 — Items_DeleteWarehouseSnapshot

## Operation

DELETE `/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one existing Warehouse snapshot, identified by its workspace ID and its snapshot ID. A warehouse snapshot is a read-only, point-in-time view of a parent Fabric warehouse's data, kept as its own item in the workspace; deleting it removes that item. The parent warehouse and its live data are unaffected — only the snapshot item itself is removed. By default the snapshot is soft-deleted if the item type supports soft deletion; passing the optional `hardDelete` parameter as `true` permanently deletes it instead, with no recovery possible.

## What it returns or changes

On success, it returns a 200 response with no body. The optional `hardDelete` query parameter (boolean) controls the deletion mode: when `true`, the snapshot is permanently deleted and cannot be recovered; when `false` or omitted, the snapshot is soft-deleted if the item type supports it. This is a write: it removes the warehouse snapshot item from the workspace, either recoverably (soft delete) or permanently (hard delete).

## Who can call it and at what scope

Effects are scoped to the single warehouse snapshot identified in the request — this operation does not affect other snapshots, the parent warehouse, or other items in the workspace. It requires write permissions for the specific warehouse snapshot. It can be called by a user, a service principal, or a managed identity. It requires the `WarehouseSnapshot.ReadWrite.All` or `Item.ReadWrite.All` delegated scope.

## Limitations

A nonexistent or inaccessible snapshot returns `ItemNotFound`. Insufficient workspace role returns `InsufficientWorkspaceRole`. Soft deletion can fail with `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), `InvalidTargetItemStateForSoftDeletion` (the item is in an invalid state), or `InvalidParentItemStateForSoftDeletion` (the item's parent is not in an Active state). The service enforces a rate limit and returns a `Retry-After` header on a 429 response. A hard delete is explicitly stated to be permanent and unrecoverable. No preview/beta flag or plan restriction is stated in the spec or documentation.
