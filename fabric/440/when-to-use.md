---
plane: Fabric
spotultra_id: "440"
operation_id: Items_CreateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

## Use this when

- You want to start mirroring an Azure Databricks Unity Catalog's tables into a Fabric workspace as a new item.
- You have an existing Azure Databricks workspace connection and want to create a mirrored catalog item pointed at a specific catalog by name.
- You want to set up mirroring in `Full` mode so everything in the catalog is synced by default, minus any exclusions.
- You want to set up mirroring in `Partial` mode so only the schemas and tables you select are synced.
- You have a previously exported definition payload for a mirrored Azure Databricks catalog and want to recreate that same configuration as a new item.
- You're provisioning a new mirrored Azure Databricks catalog and are prepared to poll a long-running operation until provisioning finishes.
