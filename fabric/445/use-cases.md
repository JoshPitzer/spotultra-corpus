---
plane: Fabric
spotultra_id: "445"
operation_id: Refresh_RefreshCatalogMetadata
capability: mirroring/mirrored-azure-databricks-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 445 — Refresh_RefreshCatalogMetadata

## 1. Picking up a newly added table without waiting for auto-sync

A data engineer added a new table to a schema in the source Azure Databricks Unity Catalog and wants it to show up in the corresponding mirrored Fabric item immediately, rather than waiting up to 15 minutes for automatic synchronization. Triggering a metadata refresh on that item pulls in the change right away.

## 2. Manually refreshing a catalog that has automatic sync disabled

A mirrored Azure Databricks catalog was deliberately configured with automatic sync disabled, so schema and table changes accumulate in the source without being reflected in Fabric until someone acts. Triggering a metadata refresh on that item brings its mirrored metadata up to date on demand.

## 3. Forcing a resync while troubleshooting a stale mirror

An analyst notices a mirrored Azure Databricks catalog's tables don't match what's currently in the source Unity Catalog and suspects the last sync failed or stalled. Triggering a metadata refresh on that specific item forces a new synchronization attempt to resolve the discrepancy.
