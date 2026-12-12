---
plane: Fabric
spotultra_id: "882"
operation_id: ComputeSettings_GetComputeSettings
capability: sql/sql-database/get-compute-settings
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 882 — ComputeSettings_GetComputeSettings

## Use this when

- I want to know the maximum vCores a Fabric SQL database can currently use.
- I need the list of vCore values a SQL database can be resized to before calling resize.
- I want to confirm a resize has fully taken effect.
