---
plane: Fabric
spotultra_id: "156"
operation_id: Discovery_DiscoverSchemas
capability: mirroring/discovery/discover-schemas
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 156 — Discovery_DiscoverSchemas

## Operation

GET `/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation browses a single, already-identified Unity Catalog catalog in an external Azure Databricks workspace and returns the schemas it contains, reached through a Databricks workspace connection. It is a read-only discovery step, one level deeper than browsing top-level catalogs: the caller has already picked a catalog by name and now wants to see what schemas live inside it, as part of deciding what to mirror into a Mirrored Azure Databricks Catalog item. It creates or changes nothing.

## What it returns or changes

This is a read-only operation; it changes no tenant state. It returns a list of `DatabricksSchema` objects for the named catalog, each with `name` (relative to the parent catalog), `storageLocation`, and `fullName` (in the form `catalog_name.schema_name`). The required `databricksWorkspaceConnectionId` query parameter identifies which Databricks workspace connection to browse through; `catalogName` in the path selects which catalog's schemas to list. Optional `maxResults` caps the page size and `continuationToken` retrieves subsequent pages.

## Who can call it and at what scope

Results are scoped to the single catalog identified by `catalogName`, within the Databricks workspace reached through `databricksWorkspaceConnectionId`, from the Fabric workspace identified by `workspaceId`. The caller must have *viewer* or higher role on that Fabric workspace. The required delegated scopes are `Workspace.Read.All`, `Workspace.ReadWrite.All`, or `DatabricksCatalog.Read.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

The Mirrored Azure Databricks Catalog item is currently in Preview. This API supports pagination. A 429 response includes a `Retry-After` header. Documented error conditions include `OperationNotSupportedForItem` and `CorruptedPayload`.
