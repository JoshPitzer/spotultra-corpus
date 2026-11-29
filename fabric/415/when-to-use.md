---
plane: Fabric
spotultra_id: "415"
operation_id: Items_GetLakehouseDefinition
capability: lakehouse/lakehouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 415 — Items_GetLakehouseDefinition

## Use this when

- You want to export a lakehouse's full configuration — shortcuts, data access roles, and platform metadata — as a portable definition.
- You want to inspect exactly which OneLake shortcuts a lakehouse has configured.
- You want to review the data access roles currently defined on a lakehouse.
- You are preparing to recreate or clone a lakehouse's configuration elsewhere and need the source lakehouse's definition first.
- You want a backup of a lakehouse's shortcuts and access-role configuration before making changes to it.
- You are auditing a lakehouse's underlying setup at the part-file level, beyond what its summary properties show.
