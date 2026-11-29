---
plane: Fabric
spotultra_id: "412"
operation_id: Items_DeleteLakehouse
capability: lakehouse/lakehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 412 — Items_DeleteLakehouse

## Spec source

`tools/sources/authoring/lakehouse/actions/lakehouse.json` — the operation located by `"x-spotultra-spotultra-id": "412"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/lakehouse.json` (spec record)

"Deletes the specified lakehouse." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}"]["delete"].summary`)
"Permissions: The caller must have write permissions for the lakehouse." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}"]["delete"].description`)
"Required Delegated Scopes: Lakehouse.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}"]["delete"].description`)
`hardDelete` query parameter: "Specifies whether to perform a hard delete. When set to true, the item is permanently deleted and cannot be recovered. When set to false or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}"]["delete"].parameters[2].description`)
Common error codes: "ItemNotFound - The requested item was not found; InsufficientWorkspaceRole - User doesn't have sufficient workspace role; FeatureNotAvailable - This could be due to the soft deletion feature not being available; UnsupportedItemType - This could be due to the soft deletion feature not supported by the requested item type; TenantSwitchDisabled - This could be due to the soft deletion feature being disabled by the tenant admin; InvalidTargetItemStateForSoftDeletion - The item is in invalid states for soft deletion; InvalidParentItemStateForSoftDeletion - The item's parent item is not in Active state." (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/items/delete-lakehouse

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
A `200` status means the request finished successfully.
`429` signals that the service's rate limit was hit; the response includes a `Retry-After` header.
