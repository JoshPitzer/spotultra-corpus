---
plane: Fabric
spotultra_id: "442"
operation_id: Items_GetMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

## 1. Confirming a mirrored catalog's sync health before building a report

A report developer is about to build a Power BI report against a mirrored Azure Databricks catalog and wants to confirm the item is actually `Mirrored` and its last sync succeeded before relying on it. Getting the item by ID returns its `mirrorStatus` and `syncDetails` directly.

## 2. Retrieving a mirrored catalog's SQL analytics endpoint connection string

An analyst has the ID of a mirrored Azure Databricks catalog and needs the connection string for its auto-generated SQL analytics endpoint to connect a T-SQL client. Getting the item by ID returns `sqlEndpointProperties` with that connection string.

## 3. Checking which Databricks catalog and connection an item mirrors

An administrator reviewing a workspace's items wants to confirm exactly which Azure Databricks catalog name and workspace connection a particular mirrored item was configured against. Getting the item by its ID returns `catalogName` and `databricksWorkspaceConnectionId` in its properties.
