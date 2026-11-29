---
plane: Fabric
spotultra_id: "157"
operation_id: Discovery_DiscoverTables
capability: mirroring/discovery/discover-tables
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 157 — Discovery_DiscoverTables

## Spec source

`tools/sources/authoring/mirroring/actions/discovery.json` — the operation located by `"x-spotultra-spotultra-id": "157"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/discovery.json` (spec record)

Returns a list of tables in the given schema from Unity Catalog. (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables"]["get"].summary`)
Note: "Mirrored Azure Databricks Catalog item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables"]["get"].description`)
Permissions: the caller must have *viewer* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `catalogName` (path, required, string); `schemaName` (path, required, string) — "The schema name." (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables"]["get"].parameters[2].description`); `databricksWorkspaceConnectionId` (query, required, uuid); `continuationToken` (query, optional); `maxResults` (query, optional, integer).

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/discovery/discover-tables

Required Delegated Scopes: `Workspace.Read.All` or `Workspace.ReadWrite.All` or `DatabricksCatalog.Read.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables?databricksWorkspaceConnectionId={databricksWorkspaceConnectionId}`, with optional `continuationToken` and `maxResults`.
Responses: 200 OK returns `DatabricksTables` (a `value` array of `DatabricksTable` objects, each with `name`, `storageLocation`, `fullName` in the form `catalog_name.schema_name.table_name`, `tableType` (`MANAGED` or `EXTERNAL`), and `dataSourceFormat` (currently only `DELTA`)). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `OperationNotSupportedForItem`, `CorruptedPayload`.
Sample response: a 200 whose `value` array holds `DatabricksTable` objects for the requested `{catalogName}` and `{schemaName}`, each carrying the always-present strings `name`, `fullName`, `storageLocation`, `tableType` and `dataSourceFormat`.

## Upstream change

The spec copy was brought to `mirroredAzureDatabricksCatalog/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[Error.moreDetails].items.members[+parameters]`
- `response.variants[200].members[+Error.parameters]`
