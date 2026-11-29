---
plane: Fabric
spotultra_id: "442"
operation_id: Items_GetMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

## Use this when

- You already know a mirrored Azure Databricks catalog's ID and want to check its current properties.
- You want to confirm which Azure Databricks catalog and workspace connection a specific mirrored item points at.
- You want to check whether a specific mirrored Azure Databricks catalog's `mirrorStatus` shows `Mirrored` or `NotMirrored` before relying on its data.
- You want to see the sync details (status, last sync time, and any error) for one specific mirrored Azure Databricks catalog.
- You want the connection string and ID of the SQL analytics endpoint that a specific mirrored Azure Databricks catalog auto-generated.
- You want to confirm whether automatic sync (`autoSync`) is enabled or disabled on a specific mirrored Azure Databricks catalog.
