---
plane: Fabric
spotultra_id: "669"
operation_id: RestorePoints_CreateRestorePoint
capability: warehouse/restore-points/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 669 — RestorePoints_CreateRestorePoint

## Spec source

`tools/sources/authoring/warehouse/actions/restore-points.json` — the operation located by `"x-spotultra-spotultra-id": "669"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/restore-points.json` (spec record)

Creates a restore point for a warehouse at the current timestamp. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["post"].description`)
Permissions: the caller must have write warehouse permission. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["post"].description`)
Required Delegated Scopes: Warehouse.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["post"].description`)
Limitations: Warehouse deletes both the system-created and user-defined restore point at the expiry of the 30 calendar day retention period. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["post"].description`)
A restore point cannot be created if there is already a restore point creation already in-progress or during warehouse creation, deletion or rename. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/restore-points/create-restore-point

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body accepts optional `displayName` (restore point name, maximum length 128 characters) and `description` (restore point description, maximum length 512 characters).
Responses: 201 Created returns a RestorePoint object (id, displayName, description, creationMode, creationDetails). 202 Accepted means the request was accepted and restore point creation is in progress, with a Location header, an x-ms-operation-id header, and a Retry-After header. 429 Too Many Requests indicates the service rate limit was exceeded, with a Retry-After header. Other status codes include the error code RestorePointCreationAlreadyInProgress.
The created RestorePoint's `creationMode` is `UserDefined` when created through this operation.

## Observed create result

A live asynchronous creation returned only the ID and description in its final result. Listing restore points confirmed the new ID and the requested name. The create response therefore requires only the ID and accepts the remaining properties when present. The shared event schema allows a null event initiator.
