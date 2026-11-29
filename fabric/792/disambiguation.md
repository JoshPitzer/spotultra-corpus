---
plane: Fabric
spotultra_id: "792"
operation_id: SQLPools_GetSQLPoolsConfiguration
capability: warehouse/sql-pools-configuration/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 792 — SQLPools_GetSQLPoolsConfiguration

## Commonly confused with

### Fabric 659 — SQLPools_Get_Sql_Pools_Configuration_(beta)

fabric/659 is the earlier beta of this same read, called with `beta=true`. Microsoft no longer publishes it, but it remains in the corpus; this operation is its released successor and needs no beta flag.

Choose Fabric 659 when: you are maintaining an integration that still calls the beta contract.

### Fabric 808 — SQLPools_UpdateSQLPoolsConfiguration

fabric/808 changes the SQL pools configuration; this operation only reads it.

Choose Fabric 808 when: you need to enable, disable or redefine pools.

### Fabric 661 — SQLAuditSettings_GetSQLAuditSettings

fabric/661 reads the SQL audit settings of one warehouse, not workspace SQL pools.

Choose Fabric 661 when: you need a warehouse's auditing configuration.

### Fabric 665 — Items_GetWarehouse

fabric/665 reads one warehouse's properties, not the workspace-level SQL pools.

Choose Fabric 665 when: you need details of a specific warehouse.
