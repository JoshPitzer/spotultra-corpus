---
plane: Fabric
spotultra_id: "882"
operation_id: ComputeSettings_GetComputeSettings
capability: sql/sql-database/get-compute-settings
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 882 — ComputeSettings_GetComputeSettings

## Commonly confused with

### Fabric 914 — ComputeSettings_ResizeCompute

fabric/914 changes the maximum vCore ceiling; this operation reads it and the allowed targets.

Choose Fabric 914 when: you want to change the ceiling.

### Fabric 619 — Items_GetSQLDatabase

fabric/619 returns the SQL database item's properties; this operation returns its compute settings.

Choose Fabric 619 when: you want the item's name, connection details or other properties.

### Fabric 623 — SQLAuditSettings_GetSQLAuditSettings

fabric/623 reads the SQL database's audit settings, another settings area under the same database.

Choose Fabric 623 when: you want auditing configuration.

### Fabric 792 — SQLPools_GetSQLPoolsConfiguration

fabric/792 reads the custom SQL pools configuration of a workspace's warehouses; this operation is for one Fabric SQL database.

Choose Fabric 792 when: you are sizing warehouse SQL pools.
