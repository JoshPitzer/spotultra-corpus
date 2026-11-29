---
plane: Fabric
spotultra_id: "441"
operation_id: Items_DeleteMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

## Use this when

- You have a specific mirrored Azure Databricks catalog, identified by its ID, that's no longer needed and want it removed from the workspace.
- You're decommissioning a mirror of an Azure Databricks catalog that's being replaced or reconfigured.
- You want a mirrored Azure Databricks catalog soft-deleted, keeping it recoverable within the item type's soft-deletion window.
- You want a mirrored Azure Databricks catalog permanently removed with no possibility of recovery, and are prepared to pass `hardDelete=true` to get that outcome.
- You're cleaning up a workspace and removing mirrored Azure Databricks catalog items that were created for a completed project.
