---
plane: Fabric
spotultra_id: "672"
operation_id: RestorePoints_UpdateRestorePoint
capability: warehouse/restore-points/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 672 — RestorePoints_UpdateRestorePoint

## Operation

PATCH `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates an existing restore point for a Fabric warehouse by changing its name or description. It does not create a new restore point and does not alter the warehouse's underlying data or the point-in-time state the restore point represents — it only relabels the restore point record identified by its ID.

The caller supplies the fields they want to change; the operation renames the restore point's display name and/or updates its description accordingly.

## What it returns or changes

The immediate response identifies the updated restore point but can contain partial metadata: displayName and creationDetails may be null, and creationMode may be absent. Read the restore point by id for its full current properties. Tenant state that changes is limited to the restore point's `displayName` (up to 128 characters) and `description` (up to 512 characters) — the restore point's id, its creation mode (UserDefined or SystemCreated), and its creation details (when and by whom it was created) are not altered by this operation.

## Who can call it and at what scope

Effects are scoped to the single restore point, within the specific warehouse, identified in the request path — this is not a tenant-wide operation. The caller must have write permission on the warehouse. The required delegated scopes are Warehouse.ReadWrite.All or Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

None stated beyond standard rate limiting: a 429 response includes a Retry-After header indicating how long to wait before retrying. If the specified restore point does not exist or the caller lacks sufficient permissions, the request returns a RestorePointNotFound error; an invalid update payload returns an InvalidRequest error.
