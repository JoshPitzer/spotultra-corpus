---
plane: Fabric
spotultra_id: "443"
operation_id: Items_UpdateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

## Use this when

- You want to rename a specific mirrored Azure Databricks catalog or update its description.
- You want to turn automatic metadata synchronization on or off for a specific mirrored Azure Databricks catalog.
- You want to switch a specific mirrored Azure Databricks catalog between `Full` and `Partial` mirroring mode.
- You want to change the storage connection a specific mirrored Azure Databricks catalog uses.
- You already know the ID of the mirrored Azure Databricks catalog whose metadata or mirroring settings need to change.
