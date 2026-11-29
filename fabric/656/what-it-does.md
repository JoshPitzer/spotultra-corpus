---
plane: Fabric
spotultra_id: "656"
operation_id: Items_UpdateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 656 — Items_UpdateWarehouseSnapshot

## Operation

PATCH `/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one existing Warehouse snapshot, identified by its workspace ID and its snapshot ID. A warehouse snapshot is a read-only, point-in-time view of a parent Fabric warehouse's data; this operation changes the snapshot item's own metadata — its display name and description — and, distinctively, can move the point in time the snapshot's data represents by updating its `snapshotDateTime`. It does not create a new snapshot, list existing snapshots, or delete one.

Renaming and redescribing a snapshot changes only how it is identified and described in the workspace. Updating the snapshot's timestamp is a substantive change: it advances or moves the snapshot to reflect the parent warehouse's data as of a different point in time, which documentation notes can be done at any time and is also how a snapshot is kept within a workspace's configured data retention window.

## What it returns or changes

On success, it returns the updated `WarehouseSnapshot` object with fields including `id`, `displayName`, `description`, `type`, `workspaceId`, and a `properties` object holding `connectionString`, `parentWarehouseId`, and `snapshotDateTime`. The request body accepts `displayName` (must follow item-type naming rules), `description` (maximum 256 characters), and `properties.snapshotDateTime` (the UTC date and time, in YYYY-MM-DDTHH:mm:ssZ format, that the snapshot should represent; if omitted, the current date and time is used). Changing `snapshotDateTime` is a tenant-state change: it moves what point-in-time data the snapshot's SQL endpoint serves when queried.

## Who can call it and at what scope

Effects are scoped to the single warehouse snapshot identified in the request — this operation does not affect other snapshots or the parent warehouse itself. It requires read and write permissions for the specific warehouse snapshot. It can be called by a user, a service principal, or a managed identity. It requires the `WarehouseSnapshot.ReadWrite.All` or `Item.ReadWrite.All` delegated scope.

## Limitations

An invalid update request returns an `InvalidRequest` error; a nonexistent or inaccessible snapshot returns `ItemNotFound`. The service enforces a rate limit and returns a `Retry-After` header on a 429 response. If decreasing a workspace's configured retention period would place an existing snapshot's timestamp outside the new retention window, the retention change is blocked until affected snapshots are advanced to a more recent timestamp (using this operation) or deleted. No preview/beta flag or plan restriction is stated in the spec or documentation.
