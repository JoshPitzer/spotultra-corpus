---
plane: Fabric
spotultra_id: "672"
operation_id: RestorePoints_UpdateRestorePoint
capability: warehouse/restore-points/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 672 — RestorePoints_UpdateRestorePoint

## Spec source

`tools/sources/authoring/warehouse/actions/restore-points.json` — the operation located by `"x-spotultra-spotultra-id": "672"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/restore-points.json` (spec record)

Updates an existing restore point by renaming the name or description of it. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["patch"].summary`)
Permissions: the caller must have write warehouse permission. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["patch"].description`)
Required Delegated Scopes: Warehouse.ReadWrite.All or Item.ReadWrite.Alll. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/restore-points/update-restore-point

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required, uuid), `warehouseId` (path, required, uuid), `restorePointId` (path, required, string).
Request body accepts optional `displayName` (restore point name, maximum length 128 characters) and `description` (restore point description, maximum length 512 characters).
Responses: 200 OK returns the updated RestorePoint object (id, displayName, description, creationMode, creationDetails). 429 Too Many Requests indicates the service rate limit was exceeded, with a Retry-After header. Other status codes include RestorePointNotFound (the requested restore point does not exist, or the caller doesn't have sufficient permissions) and InvalidRequest (invalid update request).
The sample request/response shows only `displayName` and `description` are changed by this operation; the restore point's id, creationMode, and creationDetails are unchanged in the response after the update.

## Maintained response shape

The PATCH response uses `warehouse.RestorePointUpdateResult`. A successful rename returned the ID and explicit nulls for displayName, description and creationDetails. A subsequent fabric/671 read confirmed the new name. The description field remains required and accepts either a string or null. The full restore-point read schema is unchanged.
