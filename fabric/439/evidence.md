---
plane: Fabric
spotultra_id: "439"
operation_id: Items_ListMirroredAzureDatabricksCatalogs
capability: mirroring/mirrored-azure-databricks-catalog/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "439"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-azure-databricks-catalog.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs"]["get"].description`)
`continuationToken`: a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs"]["get"].parameters[3].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/mirroring/azure-databricks.md

"When you use Fabric to read data that is registered in Unity Catalog, there is no data movement or data replication. Only the Azure Databricks catalog structure is mirrored to Fabric and the underlying catalog data is accessed through shortcuts."
"When you mirror an Azure Databricks Unity Catalog, Fabric creates these items: Mirrored Azure Databricks item, A SQL analytics endpoint on a Lakehouse."
"Mirrored catalogs are an item in Fabric Data Warehousing distinct from the Warehouse and SQL analytics endpoint."

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/mirroring/overview.md

"Microsoft Fabric offers three different approaches for bringing data into OneLake through mirroring": database mirroring (physically replicates entire databases/tables), metadata mirroring (synchronizes catalog names, schemas, and tables via OneLake shortcuts, without copying data), and open mirroring (application-written change data landed into a mirrored database item).

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/items/list-mirrored-azure-databricks-catalogs

Returns a list of mirroredAzureDatabricksCatalogs from the specified workspace. Mirrored Azure Databricks Catalog item is currently in Preview. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
`recursive`: lists items in a folder and its nested folders, or just a folder only; true lists all items in the folder and nested folders, false lists only items in the folder; default value is true.
`rootFolderId`: filters items based on a specific root folder; if not provided, the workspace is used as the root folder.
Response `MirroredAzureDatabricksCatalogs` object contains `value` (array of `MirroredAzureDatabricksCatalog`), plus `continuationToken` and `continuationUri` when more records remain.
Each `MirroredAzureDatabricksCatalog` entry includes `id`, `displayName`, `description`, `type`, `workspaceId`, `properties` (`catalogName`, `mirroringMode`, `databricksWorkspaceConnectionId`, `oneLakeTablesPath`, `sqlEndpointProperties`, `syncDetails`, `mirrorStatus`, `autoSync`, `storageConnectionId`), and `sensitivityLabel`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — invalid item type.

### https://learn.microsoft.com/en-us/fabric/mirroring/overview

Azure Databricks is listed as using the metadata-mirroring approach, the same approach used by the Dremio catalog (a Mirrored Catalog / Iceberg REST Catalog source), distinct from the database-mirroring approach used by sources such as Azure SQL Database, Snowflake, and Cosmos DB (which produce a Mirrored Database item).

## Upstream change

The spec copy was brought to `mirroredAzureDatabricksCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
