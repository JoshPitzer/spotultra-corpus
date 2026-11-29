---
plane: Fabric
spotultra_id: "443"
operation_id: Items_UpdateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

## 1. Turning on automatic metadata sync for a mirrored catalog

A team set up a mirrored Azure Databricks catalog with automatic sync disabled and now wants schema and table changes in the source catalog to propagate automatically every 15 minutes instead of requiring a manual refresh. Updating the item's `properties.autoSync` to `Enabled` makes that change.

## 2. Renaming a mirrored catalog to match a naming convention

An administrator is standardizing item names across a workspace and needs to rename a mirrored Azure Databricks catalog to fit the new convention. Updating the item's `displayName` applies the new name without touching its mirroring configuration.

## 3. Switching a mirrored catalog from full to partial mirroring

A team that originally mirrored an entire Azure Databricks catalog now wants to narrow it down to only selected schemas and tables. Updating the item's `properties.mirroringMode` to `Partial` changes that behavior going forward.
