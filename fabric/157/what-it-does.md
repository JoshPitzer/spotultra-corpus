---
plane: Fabric
spotultra_id: "157"
operation_id: Discovery_DiscoverTables
capability: mirroring/discovery/discover-tables
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 157 — Discovery_DiscoverTables

## Operation

GET `/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation browses a single, already-identified schema within a Unity Catalog catalog in an external Azure Databricks workspace and returns the tables it contains, reached through a Databricks workspace connection. It is the most specific discovery step in the Azure Databricks catalog/schema/table browsing hierarchy: the caller has already picked both a catalog and a schema by name and now wants to see the tables inside that schema, as part of deciding what to mirror into a Mirrored Azure Databricks Catalog item. It creates or changes nothing.

## What it returns or changes

This is a read-only operation; it changes no tenant state. It returns a list of `DatabricksTable` objects for the named schema, each with `name` (relative to the parent schema), `storageLocation`, `fullName` (in the form `catalog_name.schema_name.table_name`), `tableType` (`MANAGED` or `EXTERNAL`), and `dataSourceFormat` (currently only `DELTA`). The required `databricksWorkspaceConnectionId` query parameter identifies which Databricks workspace connection to browse through; `catalogName` and `schemaName` in the path select which schema's tables to list. Optional `maxResults` caps the page size and `continuationToken` retrieves subsequent pages.

## Who can call it and at what scope

Results are scoped to the single schema identified by `catalogName`/`schemaName`, within the Databricks workspace reached through `databricksWorkspaceConnectionId`, from the Fabric workspace identified by `workspaceId`. The caller must have *viewer* or higher role on that Fabric workspace. The required delegated scopes are `Workspace.Read.All`, `Workspace.ReadWrite.All`, or `DatabricksCatalog.Read.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

The Mirrored Azure Databricks Catalog item is currently in Preview. This API supports pagination. A 429 response includes a `Retry-After` header. Documented error conditions include `OperationNotSupportedForItem` and `CorruptedPayload`.
