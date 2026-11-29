---
plane: Fabric
spotultra_id: "441"
operation_id: Items_DeleteMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

## 1. Decommissioning a mirror after a Databricks catalog migration

A team migrated its Azure Databricks Unity Catalog to a new workspace connection and no longer needs the old mirrored catalog item pointing at the retired connection. Deleting the old item by its ID removes it from the Fabric workspace.

## 2. Cleaning up mirrors from a finished project

A workspace administrator is tidying up a workspace after a project wraps up and finds several Mirrored Azure Databricks Catalog items that are no longer referenced by any report or pipeline. Deleting each one by ID clears them out of the workspace.

## 3. Permanently removing a mirrored catalog created in error

An engineer accidentally created a mirrored Azure Databricks catalog pointed at the wrong catalog name and wants it gone immediately with no chance of recovery. Calling delete with `hardDelete=true` on that item's ID permanently removes it.
