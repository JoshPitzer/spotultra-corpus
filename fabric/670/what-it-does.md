---
plane: Fabric
spotultra_id: "670"
operation_id: RestorePoints_DeleteRestorePoint
capability: warehouse/restore-points/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 670 — RestorePoints_DeleteRestorePoint

## Operation

DELETE `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently removes a specific restore point from a Fabric warehouse, identified by its restore point ID. Once deleted, that restore point can no longer be viewed, updated, or used as a target to restore the warehouse's data.

Only user-defined restore points can be deleted this way; restore points the system creates automatically cannot be removed through this operation. Deleting a restore point does not change the warehouse's current data — it removes the checkpoint itself, not the state of the warehouse at the time it runs.

## What it returns or changes

A successful call returns no response body — only confirmation that the request completed. The tenant state that changes is the removal of the identified restore point record; the warehouse's live data is unaffected.

## Who can call it and at what scope

Effects are scoped to the single restore point, within the specific warehouse, identified in the request path — this is not a tenant-wide operation. The caller must have write permission on the warehouse. The required delegated scopes are Warehouse.ReadWrite.All or Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

Only user-defined restore points can be deleted; system-created restore points cannot be deleted and attempting to do so returns a CannotDeleteAutomaticRestorePointException error. If the specified restore point does not exist or the caller lacks sufficient permissions, the request returns a RestorePointNotFound error. The operation is rate-limited; a 429 response includes a Retry-After header indicating how long to wait before retrying.
