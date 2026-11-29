---
plane: Fabric
spotultra_id: "655"
operation_id: Items_GetWarehouseSnapshot
capability: warehouse/warehouse-snapshot/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 655 — Items_GetWarehouseSnapshot

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` — the operation located by `"x-spotultra-spotultra-id": "655"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` (spec record)

"Returns properties of the specified Warehouse snapshot." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["get"].summary`)
Permissions: "The caller must have *read* permissions for the warehouse snapshot." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["get"].description`)
Required Delegated Scopes: "WarehouseSnapshot.Read.All or WarehouseSnapshot.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["get"].description`)
URI parameters: `warehouseSnapshotId` (path, required, string uuid) — "The Warehouse snapshot ID." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["get"].parameters[1].description`); `workspaceId` (path, required, string uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["get"].parameters[0].description`)
Responses: 200 OK returns a `WarehouseSnapshot` object; 429 Too Many Requests on rate limiting with a `Retry-After` header; other status codes include `ItemNotFound` — "The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["get"].responses.default.description`)
`WarehouseSnapshotProperties` fields: `connectionString` — "The SQL connection string connected to the workspace containing this warehouse." (`definitions["warehouseSnapshot.WarehouseSnapshotProperties"].properties.connectionString.description`); `parentWarehouseId` — "The parent Warehouse ID." (`definitions["warehouseSnapshot.WarehouseSnapshotProperties"].properties.parentWarehouseId.description`); `snapshotDateTime` — "The current warehouse snapshot date and time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format." (`definitions["warehouseSnapshot.WarehouseSnapshotProperties"].properties.snapshotDateTime.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-warehouse/create-manage-warehouse-snapshot.md

"Connect to the snapshot just like a warehouse. In the settings of your warehouse snapshot, select the SQL endpoint page to view and copy the SQL connection string." — confirms the `connectionString` property is used to connect to and query the snapshot.

### https://learn.microsoft.com/en-us/rest/api/fabric/warehousesnapshot/items/get-warehouse-snapshot

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}`.
`WarehouseSnapshot` fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` (a `WarehouseSnapshotProperties` object).
Sample request: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}` returns a 200 response with `id`, `displayName`, `description`, `type`, `workspaceId`, `properties` (`connectionString`, `parentWarehouseId`, `snapshotDateTime`), and `sensitivityLabel`, of which the contract marks only `type` as always present.

### https://learn.microsoft.com/en-us/fabric/data-warehouse/create-manage-warehouse-snapshot

The snapshot guide reads a snapshot through the generic items endpoint, `GET /v1/workspaces/{workspaceId}/items/{itemId}`, the same get-by-ID retrieval, shown in the context of the Fabric portal workflow for managing warehouse snapshots.

## Upstream change

The spec copy was brought to `warehouseSnapshot/swagger.json` paths["/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
