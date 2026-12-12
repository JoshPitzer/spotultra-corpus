---
plane: Fabric
spotultra_id: "914"
operation_id: ComputeSettings_ResizeCompute
capability: sql/sql-database/resize-compute
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute/resize
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 914 — ComputeSettings_ResizeCompute

## Commonly confused with

### Fabric 882 — ComputeSettings_GetComputeSettings

fabric/882 reads the current ceiling and the allowed targets; this operation changes the ceiling.

Choose Fabric 882 when: you need to see the settings or choose a target.

### Fabric 620 — Items_UpdateSQLDatabase

fabric/620 updates the SQL database item's name or description; this operation changes its compute.

Choose Fabric 620 when: you want to rename or describe the database.

### Fabric 808 — SQLPools_UpdateSQLPoolsConfiguration

fabric/808 updates the custom SQL pools configuration of a workspace's warehouses; this operation resizes one Fabric SQL database.

Choose Fabric 808 when: you are configuring warehouse SQL pools.
