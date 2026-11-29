---
plane: Fabric
spotultra_id: "442"
operation_id: Items_GetMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current basic properties of one specific, already-identified Mirrored Azure Databricks Catalog item in a Fabric workspace. A Mirrored Azure Databricks Catalog mirrors an Azure Databricks Unity Catalog's schema and table metadata into OneLake, with the underlying data reached through OneLake shortcuts rather than copied; this operation reads that item's current state rather than any content of the mirrored tables themselves.

Given the workspace ID and the item's own ID, it returns exactly that one item's record — not a list and not the item's full definition payload.

## What it returns or changes

The response is a single `MirroredAzureDatabricksCatalog` object: `id`, `displayName`, `description`, `type`, `workspaceId`, `sensitivityLabel`, and a `properties` block containing `catalogName` (the Azure Databricks catalog name), `databricksWorkspaceConnectionId`, `mirroringMode` (`Full` or `Partial`), `oneLakeTablesPath`, `sqlEndpointProperties` (the auto-generated SQL analytics endpoint's `id` and `connectionString`), `syncDetails` (sync `status` and `lastSyncDateTime`, with `errorInfo` when applicable), `mirrorStatus` (`Mirrored` or `NotMirrored`), `autoSync` (`Enabled` or `Disabled`), and `storageConnectionId`. This is a read: no tenant state changes as a result of calling it.

## Who can call it and at what scope

The result is scoped to the single item identified by `mirroredAzureDatabricksCatalogId` within the workspace named by `workspaceId`. The caller must have at least *read* permissions for the mirrored Azure Databricks catalog. The required delegated scopes are MirroredAzureDatabricksCatalog.Read.All, MirroredAzureDatabricksCatalog.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The item type is in Preview. A 429 response indicates the service rate limit was exceeded, returning a `Retry-After` header. The common error `ItemNotFound` is returned when the requested item doesn't exist. No other limits are stated.
