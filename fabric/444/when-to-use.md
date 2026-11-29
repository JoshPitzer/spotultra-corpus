---
plane: Fabric
spotultra_id: "444"
operation_id: Items_GetMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

## Use this when

- You need the full definition payload of a specific mirrored Azure Databricks catalog, not just its basic properties.
- You want to export a mirrored Azure Databricks catalog's configuration so it can be recreated as a new item elsewhere.
- You want to inspect the raw definition parts (path, payload, payload type) behind a specific mirrored Azure Databricks catalog.
- You're preparing to modify a mirrored Azure Databricks catalog's definition and need to read the current definition first as a baseline.
- You're troubleshooting a mirrored Azure Databricks catalog's configuration and need to see exactly what its definition currently contains.
