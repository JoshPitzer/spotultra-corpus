---
plane: Fabric
spotultra_id: "444"
operation_id: Items_GetMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "444"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` (spec record)

Permissions: the caller must have *read and write* permissions for the mirrored azure databricks catalog. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition"]["post"].description`)
Required Delegated Scopes: MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition"]["post"].description`)
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition`, with optional query parameter `format` — "The format of the Mirrored Azure Databricks Catalog public definition." (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition"]["post"].parameters[2].description`)
For contrast, the sibling `updateDefinition` operation is documented as "Overrides the definition for the specified mirroredAzureDatabricksCatalog," (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition"]["post"].summary`) confirming that `getDefinition` (this operation) is the read counterpart that returns the current definition without changing it.

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/items/get-mirrored-azure-databricks-catalog-definition

Returns the specified mirroredAzureDatabricksCatalog public definition. Mirrored Azure Databricks Catalog item is currently in Preview. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
200 response returns a `MirroredAzureDatabricksCatalogDefinitionResponse` containing a `definition` (`MirroredAzureDatabricksCatalogPublicDefinition`, made up of `parts`, each with `path`, `payload`, and `payloadType`). 202 response indicates retrieving the definition is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header.
Common error code: `OperationNotSupportedForItem` — operation not supported for the requested item.
Although the HTTP verb is POST (this operation reads the definition rather than writing one; the request body is empty and no tenant state is changed).

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/items/update-mirrored-azure-databricks-catalog-definition

Linked for reference. No text from this page is reproduced here.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
