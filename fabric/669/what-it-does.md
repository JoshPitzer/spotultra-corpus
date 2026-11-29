---
plane: Fabric
spotultra_id: "669"
operation_id: RestorePoints_CreateRestorePoint
capability: warehouse/restore-points/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 669 — RestorePoints_CreateRestorePoint

## Operation

POST `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new restore point for a Fabric warehouse, capturing the warehouse's state at the current timestamp so it can later be reverted to. The caller may optionally supply a display name and a description for the restore point; if omitted, the warehouse still records the restore point without those labels.

The operation is a long-running operation. A request may complete immediately with the created restore point, or it may be accepted for asynchronous processing while the restore point is being created, in which case the caller tracks completion through the returned operation status.

A restore point created this way is always user-defined, distinct from restore points the system creates automatically. Restore points are not permanent: the warehouse deletes both system-created and user-defined restore points once they reach the 30 calendar day retention period.

Only one restore point creation can be in progress for a warehouse at a time, and a restore point cannot be created while the warehouse itself is being created, deleted, or renamed.

## What it returns or changes

On synchronous completion (201 Created), the response is the new restore point's properties: its id, display name, description, creation mode (UserDefined), and creation details (the UTC timestamp of the event and the identity of the principal who initiated it). On asynchronous acceptance (202 Accepted), the response carries a Location header and an operation ID for tracking the long-running operation instead of the restore point body.

The optional `displayName` (up to 128 characters) and `description` (up to 512 characters) request fields set the restore point's name and description; if provided, they change nothing about the warehouse's data — only the label attached to this new restore point.

## Who can call it and at what scope

Results and effects are scoped to the specific warehouse identified by `workspaceId` and `warehouseId` in the request path — this is not a tenant-wide operation. The caller must have write permission on the warehouse. The required delegated scopes are Warehouse.ReadWrite.All or Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

Restore points (both system-created and user-defined) are deleted automatically at the expiry of a 30 calendar day retention period. A restore point cannot be created while another restore point creation is already in progress for the same warehouse, or while the warehouse is being created, deleted, or renamed. The operation is rate-limited; a 429 response includes a Retry-After header indicating how long to wait before retrying.
