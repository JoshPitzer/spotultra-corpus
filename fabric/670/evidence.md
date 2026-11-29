---
plane: Fabric
spotultra_id: "670"
operation_id: RestorePoints_DeleteRestorePoint
capability: warehouse/restore-points/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 670 — RestorePoints_DeleteRestorePoint

## Spec source

`tools/sources/authoring/warehouse/actions/restore-points.json` — the operation located by `"x-spotultra-spotultra-id": "670"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/restore-points.json` (spec record)

Deletes a restore point specified for a warehouse. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["delete"].summary`)
Permissions: the caller must have write warehouse permission. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["delete"].description`)
Required Delegated Scopes: Warehouse.ReadWrite.All or Item.ReadWrite.Alll. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["delete"].description`)
Limitations: you can delete user-defined restore points, but system-created restore points cannot be deleted. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/restore-points/delete-restore-point

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required, uuid), `warehouseId` (path, required, uuid), `restorePointId` (path, required, string).
Responses: 200 OK indicates the request completed successfully (no response body). 429 Too Many Requests indicates the service rate limit was exceeded, with a Retry-After header. Other status codes include RestorePointNotFound (the requested restore point does not exist, or the caller doesn't have sufficient permissions) and CannotDeleteAutomaticRestorePointException (system generated restore points cannot be deleted).
