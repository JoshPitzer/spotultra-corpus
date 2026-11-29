---
plane: Fabric
spotultra_id: "441"
operation_id: Items_DeleteMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "441"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` (spec record)

Permissions: the caller must have *write* permissions for the mirrored azure databricks catalog. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}"]["delete"].description`)
Required Delegated Scopes: MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}"]["delete"].description`)
`hardDelete`: "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}"]["delete"].parameters[2].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/mirroring/azure-databricks.md

"When you use Fabric to read data that is registered in Unity Catalog, there is no data movement or data replication. Only the Azure Databricks catalog structure is mirrored to Fabric and the underlying catalog data is accessed through shortcuts."
"When you mirror an Azure Databricks Unity Catalog, Fabric creates these items: Mirrored Azure Databricks item, A SQL analytics endpoint on a Lakehouse."

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/items/delete-mirrored-azure-databricks-catalog

Deletes the specified mirroredAzureDatabricksCatalog. Mirrored Azure Databricks Catalog item is currently in Preview.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}`, with optional query parameter `hardDelete`.
200 response indicates the request completed successfully, with no response body.
429 response returns a `Retry-After` header.
Common error codes: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — user doesn't have sufficient workspace role; `FeatureNotAvailable` — soft deletion feature not available; `UnsupportedItemType` — soft deletion not supported by the requested item type; `TenantSwitchDisabled` — soft deletion disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in Active state.
