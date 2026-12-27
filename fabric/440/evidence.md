---
plane: Fabric
spotultra_id: "440"
operation_id: Items_CreateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "440"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs"]["post"].description`)
Required Delegated Scopes: MirroredAzureDatabricksCatalog.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs"]["post"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/mirroring/azure-databricks.md

"When you use Fabric to read data that is registered in Unity Catalog, there is no data movement or data replication. Only the Azure Databricks catalog structure is mirrored to Fabric and the underlying catalog data is accessed through shortcuts."
"When you mirror an Azure Databricks Unity Catalog, Fabric creates these items: Mirrored Azure Databricks item, A SQL analytics endpoint on a Lakehouse."

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/mirroring/overview.md

"Microsoft Fabric offers three different approaches for bringing data into OneLake through mirroring": database mirroring, metadata mirroring, and open mirroring. Azure Databricks uses the metadata-mirroring approach — the same approach used for the Dremio catalog (a Mirrored Catalog / Iceberg REST Catalog source) — which is distinct from the database-mirroring approach that produces a Mirrored Database item (used by sources such as Azure SQL Database, Snowflake, and Cosmos DB).

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/items/create-mirrored-azure-databricks-catalog

Creates a mirroredAzureDatabricksCatalog in the specified workspace. Mirrored Azure Databricks Catalog item is currently in Preview. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs`.
Request body: `displayName` (required string), `description` (optional, max 256 characters), `creationPayload` (optional `MirroredAzureDatabricksCatalogCreationPayload` — `catalogName`, `databricksWorkspaceConnectionId`, `mirroringMode`, optional `storageConnectionId`), `definition` (optional `MirroredAzureDatabricksCatalogPublicDefinition` — a `parts` array), `sensitivityLabelSettings` (optional).
A request supplies either `definition` or `creationPayload`, never both together; one documented example creates the catalog from a creation payload and the other creates it from a definition.
201 response returns the created `MirroredAzureDatabricksCatalog` (with `id`, `displayName`, `description`, `type`, `workspaceId`, `sensitivityLabel`). 202 response indicates provisioning is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header.
Common error codes: `InvalidItemType` — item type is invalid; `ItemDisplayNameAlreadyInUse` — item display name is already used; `CorruptedPayload` — the provided payload is corrupted.

## Upstream change

The spec copy was brought to `mirroredAzureDatabricksCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

That a request takes at most one of `definition` and `creationPayload` is stated on Microsoft's create page (above). It was not tested against the service.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left.
