---
plane: Fabric
spotultra_id: "673"
operation_id: RestorePoints_RestoreToRestorePoint
capability: warehouse/restore-points/restore
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 673 — RestorePoints_RestoreToRestorePoint

## Operation

POST `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation restores a Fabric warehouse in-place to a restore point that was previously captured — either a system-created restore point or one a user created earlier. It reverts the warehouse to the state that restore point represents, rather than returning information about the warehouse or the restore point itself.

Because a restoration takes time, the operation runs as a long-running operation (LRO). The initial call is accepted and tracked, and its completion is confirmed by polling the operation status rather than by a single synchronous response.

Only one restoration can run against a warehouse at a time: the API rejects a new restore request while a prior restoration to a restore point is still in progress.

## What it returns or changes

This is a write operation. It changes the actual data content of the target warehouse, replacing its current state with the state captured at the specified restore point. It does not return warehouse or restore-point metadata as its result.

On success, the call returns either a 200 (request completed) or a 202 (request accepted, restoration in progress). The 202 response includes a `Location` header pointing to the operation-status resource, an `x-ms-operation-id` for tracking the long-running operation, and a `Retry-After` header indicating how long to wait before polling again. The only inputs are the workspace ID, the warehouse ID, and the ID of the restore point to restore to — there is no request body and no optional parameters to alter the behavior.

## Who can call it and at what scope

Effects are scoped to the single specified warehouse within the specified workspace — this operation reverts the data of one named warehouse, not tenant-wide state. The caller must hold *restore* warehouse permission on that warehouse, and the call requires the `Warehouse.Restore.All` delegated scope. Both interactive users and service principals or managed identities are supported.

## Limitations

A restoration cannot be started while another restoration to a restore point is already in progress for the same warehouse — the request fails with `RestorePointRestorationAlreadyInProgress` in that case. A restore also fails with `RestorePointNotFound` if the specified restore point does not exist or the caller lacks sufficient permission. The service enforces a rate limit; when exceeded, it returns a 429 with a `Retry-After` header.
