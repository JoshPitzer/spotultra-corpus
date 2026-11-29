---
plane: Fabric
spotultra_id: "673"
operation_id: RestorePoints_RestoreToRestorePoint
capability: warehouse/restore-points/restore
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 673 — RestorePoints_RestoreToRestorePoint

## Spec source

`tools/sources/authoring/warehouse/actions/restore-points.json` — the operation located by `"x-spotultra-spotultra-id": "673"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/restore-points.json` (spec record)

Summary: "Restores a warehouse in-place to the restore point specified." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].summary`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].description`)
Permissions: "The caller must have *restore* warehouse permission." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].description`)
Required Delegated Scopes: "Warehouse.Restore.All" (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].description`)
Limitations: "A restore point cannot be restored if there is another restore point restoration already in-progress." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].description`)
URI parameters: `restorePointId` (path, required, string) — "The restore point ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].parameters[2].description`); `warehouseId` (path, required, uuid) — "The warehouse ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].parameters[0].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].responses["200"].description`); 202 Accepted — "Request accepted, restore point restoration in progress." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers; 429 Too Many Requests — rate limit exceeded, `Retry-After` header returned; Other status codes — common error codes `RestorePointNotFound` ("The requested restore point does not exist, or the caller doesn't have sufficient permissions for this operation." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].responses.default.description`)) and `RestorePointRestorationAlreadyInProgress` ("A restore point restoration is already in-progress." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore"]["post"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/restore-points/restore-to-restore-point

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore`
