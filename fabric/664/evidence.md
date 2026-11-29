---
plane: Fabric
spotultra_id: "664"
operation_id: Items_DeleteWarehouse
capability: warehouse/warehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 664 — Items_DeleteWarehouse

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse.json` — the operation located by `"x-spotultra-spotultra-id": "664"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse.json` (spec record)

Deletes the specified warehouse. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["delete"].summary`)

Permissions: The caller must have *write* permissions for the warehouse. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["delete"].description`)

Required Delegated Scopes: Warehouse.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["delete"].description`)

URI parameter `hardDelete` (query, boolean, optional): "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["delete"].parameters[2].description`)

Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["delete"].responses["200"].description`) 429 Too Many Requests — rate limit exceeded, with a `Retry-After` header. Other status codes carry common error codes: ItemNotFound (item not found), InsufficientWorkspaceRole (user lacks sufficient workspace role), FeatureNotAvailable (soft deletion feature not available), UnsupportedItemType (soft deletion not supported by this item type), TenantSwitchDisabled (soft deletion disabled by tenant admin), InvalidTargetItemStateForSoftDeletion, InvalidParentItemStateForSoftDeletion.

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/items/delete-warehouse

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.

Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses/{warehouseId}`, with an optional `hardDelete` query parameter: `DELETE .../warehouses/{warehouseId}?hardDelete={hardDelete}`.

Example: a plain `DELETE /v1/workspaces/{workspaceId}/warehouses/{warehouseId}` request returns status 200; the same request with the optional boolean `hardDelete` query parameter set to true also returns status 200 and permanently removes the warehouse.
