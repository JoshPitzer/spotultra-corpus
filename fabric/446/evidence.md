---
plane: Fabric
spotultra_id: "446"
operation_id: Items_UpdateMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "446"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` (spec record)

"Overrides the definition for the specified mirroredAzureDatabricksCatalog." (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition"]["post"].summary`) Mirrored Azure Databricks Catalog item is currently in Preview. This API supports long running operations (LRO).
Permissions: the caller must have *read and write* permissions for the mirrored azure databricks catalog. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. "Item.Execute.All is required if you are updating AutoSync property." (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/items/update-mirrored-azure-databricks-catalog-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition`.
Request body: `definition` (required `MirroredAzureDatabricksCatalogPublicDefinition` — a `parts` array, each part with `path`, `payload`, and `payloadType`).
200 response indicates the request completed successfully, no body. 202 response indicates update definition is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header.
Common error codes: `OperationNotSupportedForItem` — operation not supported for requested item; `CorruptedPayload` — the provided payload is corrupted.
