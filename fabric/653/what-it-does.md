---
plane: Fabric
spotultra_id: "653"
operation_id: Items_CreateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 653 — Items_CreateWarehouseSnapshot

## Operation

POST `/v1/workspaces/{workspaceId}/warehouseSnapshots` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new warehouse snapshot in a workspace: a point-in-time capture of an existing parent warehouse, identified by `parentWarehouseId`, taken either at the current moment or at a specific UTC date and time supplied via `snapshotDateTime`. The new snapshot needs a `displayName` that follows the naming rules for its item type, and can optionally carry a `description`, be placed into a specific `folderId` rather than the workspace root, and have a sensitivity label applied through `sensitivityLabelSettings`. Because provisioning a snapshot can take time, this operation supports long-running operations: it can complete immediately with the created snapshot, or return an in-progress status that the caller tracks to completion.

## What it returns or changes

This is a write operation: it adds a new warehouse snapshot item to the workspace. On immediate success it returns a 201 status with the created `WarehouseSnapshot` object. If provisioning takes longer, it returns a 202 status along with a `Location` header, an `x-ms-operation-id`, and a `Retry-After` header, which together let the caller poll for the operation's outcome. The `creationPayload.parentWarehouseId` determines which existing warehouse the snapshot is taken from, and `creationPayload.snapshotDateTime` determines which point in time the snapshot represents.

## Who can call it and at what scope

The action is scoped to the workspace named in the path, not tenant-wide: the caller must hold a *contributor* workspace role or higher on that workspace. The required delegated scope is WarehouseSnapshot.ReadWrite.All or Item.ReadWrite.All. The operation supports user identities as well as service principal and managed identities.

## Limitations

The workspace must be on a supported Fabric capacity to create a warehouse snapshot. The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. Creation can also fail with InvalidItemType, ItemDisplayNameAlreadyInUse (the chosen display name is already taken), CorruptedPayload, or WorkspaceItemsLimitExceeded (the workspace has reached its item limit).
