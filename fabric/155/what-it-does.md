---
plane: Fabric
spotultra_id: "155"
operation_id: Discovery_DiscoverCatalogs
capability: mirroring/discovery/discover-catalogs
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 155 — Discovery_DiscoverCatalogs

## Operation

GET `/v1/workspaces/{workspaceId}/azureDatabricks/catalogs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation browses an external Azure Databricks workspace's Unity Catalog and returns the top-level catalogs available there, reached through a Databricks workspace connection already configured in the Fabric workspace. It is a read-only discovery step used before creating a Mirrored Azure Databricks Catalog item: it lets a caller see what catalogs exist in the source Databricks environment so they can decide which one to mirror. It does not create, modify, or mirror anything itself — it only lists what's available in Unity Catalog.

## What it returns or changes

This is a read-only operation; it changes no tenant state and touches nothing in the source Databricks workspace. It returns a list of `DatabricksCatalog` objects, each with `name`, `catalogType` (currently only `MANAGED_CATALOG`), `storageLocation`, and `fullName`. The required `databricksWorkspaceConnectionId` query parameter identifies which Databricks workspace connection to browse through. Optional `maxResults` caps the page size and `continuationToken` retrieves subsequent pages.

## Who can call it and at what scope

Results are scoped to the Fabric workspace identified by `workspaceId` and to the specific Databricks workspace reached through the supplied `databricksWorkspaceConnectionId`; it does not browse any other connection. The caller must have *viewer* or higher role on that Fabric workspace. The required delegated scopes are `Workspace.Read.All`, `Workspace.ReadWrite.All`, or `DatabricksCatalog.Read.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

The Mirrored Azure Databricks Catalog item is currently in Preview. This API supports pagination. A 429 response includes a `Retry-After` header. Documented error conditions include `OperationNotSupportedForItem` and `CorruptedPayload`.
