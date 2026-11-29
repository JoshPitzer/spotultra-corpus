---
plane: Fabric
spotultra_id: "427"
operation_id: Items_UpdateLakehouseDefinition
capability: lakehouse/lakehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 427 — Items_UpdateLakehouseDefinition

## Use this when

- You want to replace a lakehouse's shortcuts with a new set defined elsewhere.
- You need to apply a saved or exported lakehouse definition to restore a lakehouse to a known configuration.
- You want to push a lakehouse's data access roles configuration in as a whole, replacing whatever was there before.
- You are rolling out the same shortcuts and access-role setup to a lakehouse as part of a deployment pipeline.
- You want the lakehouse's display name and description updated from the metadata carried inside the definition's `.platform` file at the same time the definition is applied.
- You captured a lakehouse's definition earlier as a backup and now need to restore it after an unwanted change.
