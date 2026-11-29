---
plane: Fabric
spotultra_id: "654"
operation_id: Items_DeleteWarehouseSnapshot
capability: warehouse/warehouse-snapshot/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 654 — Items_DeleteWarehouseSnapshot

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` — the operation located by `"x-spotultra-spotultra-id": "654"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` (spec record)

"Deletes the specified Warehouse snapshot." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].summary`)
Permissions: "The caller must have *write* permissions for the warehouse snapshot." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].description`)
Required Delegated Scopes: "WarehouseSnapshot.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].description`)
URI parameters: `warehouseSnapshotId` (path, required, string uuid) — "The Warehouse snapshot ID." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].parameters[1].description`); `workspaceId` (path, required, string uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].parameters[0].description`); `hardDelete` (query, optional, boolean) — "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].parameters[2].description`)
Responses: 200 OK, no body, "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].responses["200"].description`); 429 Too Many Requests on rate limiting with a `Retry-After` header; other status codes include `ItemNotFound` — "The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].responses.default.description`); `InsufficientWorkspaceRole` — "User doesn't have sufficient workspace role." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].responses.default.description`); `FeatureNotAvailable` — "This could be due to the soft deletion feature not being available." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].responses.default.description`); `UnsupportedItemType` — "This could be due to the soft deletion feature not supported by the requested item type." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].responses.default.description`); `TenantSwitchDisabled` — "This could be due to the soft deletion feature being disabled by the tenant admin." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["delete"].responses.default.description`); `InvalidTargetItemStateForSoftDeletion` and `InvalidParentItemStateForSoftDeletion` — describe items or parent items in invalid states for soft deletion.

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-warehouse/create-manage-warehouse-snapshot.md

"Delete — You can delete a warehouse snapshot in the Fabric portal or with the REST API." — confirms deletion is available both through the portal and this REST operation.

### https://learn.microsoft.com/en-us/rest/api/fabric/warehousesnapshot/items/delete-warehouse-snapshot

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}`, with optional parameters: `DELETE .../warehouseSnapshots/{warehouseSnapshotId}?hardDelete={hardDelete}`.
The examples cover a `DELETE /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}` request without the optional boolean `hardDelete` query parameter (soft delete) and one with `hardDelete` set to true (permanent, unrecoverable delete), both returning 200 with no body.

### https://learn.microsoft.com/en-us/fabric/data-warehouse/create-manage-warehouse-snapshot

The snapshot guide deletes a snapshot through the generic items endpoint, `DELETE /v1/workspaces/{workspaceId}/items/{itemId}`, which corroborates the delete-by-ID shape of the request against the workspace and snapshot IDs.
