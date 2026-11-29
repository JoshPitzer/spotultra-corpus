---
plane: Fabric
spotultra_id: "446"
operation_id: Items_UpdateMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

## Use this when

- You have a complete new definition payload for a specific mirrored Azure Databricks catalog and want to apply it wholesale, replacing what's there now.
- You exported a mirrored Azure Databricks catalog's definition from another workspace and want to apply that same configuration to an existing item.
- You're programmatically regenerating a mirrored Azure Databricks catalog's definition content (its parts) and need to push the new version.
- You want to overwrite a mirrored Azure Databricks catalog's definition after making changes to it outside of Fabric's own update workflow.
- You've validated a new definition payload and are prepared to poll a long-running operation until the definition update finishes.
