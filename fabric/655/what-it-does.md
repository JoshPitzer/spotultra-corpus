---
plane: Fabric
spotultra_id: "655"
operation_id: Items_GetWarehouseSnapshot
capability: warehouse/warehouse-snapshot/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 655 — Items_GetWarehouseSnapshot

## Operation

GET `/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current properties of one Warehouse snapshot, identified by its workspace ID and its snapshot ID. A warehouse snapshot is a read-only, point-in-time view of a parent Fabric warehouse's data as of a specific timestamp; it is created and managed as its own item inside a workspace, separate from the warehouse it was taken from. This is a single-item lookup: given a workspace ID and a snapshot ID, it returns that snapshot's properties as they stand right now. It does not list all snapshots in a workspace, create a new snapshot, or change anything about the snapshot.

The response describes the snapshot as an item — its display name, description, type, workspace ID, folder ID, tags, default identity, and sensitivity label — plus properties specific to warehouse snapshots: the SQL connection string used to query it, the ID of the parent warehouse it was taken from, and the date and time the snapshot represents.

## What it returns or changes

On success, it returns a `WarehouseSnapshot` object with fields including: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties` object holding `connectionString` (the SQL connection string used to query the snapshot), `parentWarehouseId` (the ID of the warehouse the snapshot was taken from), and `snapshotDateTime` (the UTC date and time the snapshot's data reflects). This is a read: nothing about the snapshot or its parent warehouse changes as a result of calling it. There are no optional request parameters beyond the required workspace ID and snapshot ID in the path.

## Who can call it and at what scope

Results are scoped to the single warehouse snapshot identified in the request — this operation does not return data about other snapshots or about the parent warehouse itself. It requires read permissions for the specific warehouse snapshot. It can be called by a user, a service principal, or a managed identity. It requires the `WarehouseSnapshot.Read.All`, `WarehouseSnapshot.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All` delegated scope.

## Limitations

If the snapshot does not exist or the caller lacks sufficient permissions, the request fails with an `ItemNotFound` error. The service enforces a rate limit and returns a `Retry-After` header on a 429 response indicating how long to wait before retrying. No pagination applies to a single-item lookup. No preview/beta flag or plan restriction is stated in the spec or documentation.
