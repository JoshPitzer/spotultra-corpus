---
plane: Fabric
spotultra_id: "445"
operation_id: Refresh_RefreshCatalogMetadata
capability: mirroring/mirrored-azure-databricks-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 445 — Refresh_RefreshCatalogMetadata

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "445"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` (spec record)

"Refresh Databricks catalog metadata in mirroredAzureDatabricksCatalogs Item." (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata"]["post"].summary`) Mirrored Azure Databricks Catalog item is currently in Preview. This API supports long running operations (LRO).
Permissions: "The API caller must have *contributor* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata"]["post"].description`)
Required Delegated Scopes: MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata"]["post"].description`)
200 response indicates the request completed successfully, no body. 202 response indicates "Databricks Catalog metadata refresh is in progress" (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata"]["post"].responses["202"].description`) and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers.

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/refresh/refresh-catalog-metadata

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata`. No request body.
429 response returns a `Retry-After` header.
Common error codes: `OperationNotSupportedForItem` — operation not supported for requested item; `CorruptedPayload` — the provided payload is corrupted.

### https://learn.microsoft.com/en-us/fabric/mirroring/azure-databricks

Automatic sync of future catalog changes is on by default for a newly created Azure Databricks mirror. Fabric then follows, with no API call, the schemas added to or removed from the Databricks catalog and the tables added to or removed from each schema. That is the automatic path. The `AutoSync` definition elsewhere in the same spec covers the other case: with automatic sync off, users have to refresh the metadata by hand, and this operation is that manual refresh, run on demand.
