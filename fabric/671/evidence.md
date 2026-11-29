---
plane: Fabric
spotultra_id: "671"
operation_id: RestorePoints_GetRestorePoint
capability: warehouse/restore-points/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 671 — RestorePoints_GetRestorePoint

## Spec source

`tools/sources/authoring/warehouse/actions/restore-points.json` — the operation located by `"x-spotultra-spotultra-id": "671"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/restore-points.json` (spec record)

Returns the properties of a restore point specified for a warehouse. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["get"].summary`)
Permissions: the caller must have read or write warehouse permission. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["get"].description`)
Required Delegated Scopes: Warehouse.Read.All or Warehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/restore-points/get-restore-point

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required, uuid), `warehouseId` (path, required, uuid), `restorePointId` (path, required, string).
Responses: 200 OK returns a RestorePoint object (id, displayName, description, creationMode, creationDetails including eventDateTime and eventInitiator). 429 Too Many Requests indicates the service rate limit was exceeded, with a Retry-After header. Other status codes include the error code RestorePointNotFound, returned when the requested restore point does not exist or the caller lacks sufficient permissions.
The 200 response is a single `RestorePoint` object whose `creationMode` holds `UserDefined` or `SystemCreated` and whose `creationDetails` carries `eventDateTime` (date-time, UTC) and a nullable `eventInitiator` principal (`id`, `displayName`, `type`, and type-specific details such as `userDetails.userPrincipalName` when `type` is `User`).
