---
plane: Fabric
spotultra_id: "808"
operation_id: SQLPools_UpdateSQLPoolsConfiguration
capability: warehouse/sql-pools-configuration/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 808 — SQLPools_UpdateSQLPoolsConfiguration

## Commonly confused with

### Fabric 660 — SQLPools_Update_Sql_Pools_Configuration_(beta)

fabric/660 is the earlier beta of this same update, called with `beta=true`. Microsoft no longer publishes it, but it remains in the corpus; this operation is its released successor and needs no beta flag.

Choose Fabric 660 when: you are maintaining an integration that still calls the beta contract.

### Fabric 792 — SQLPools_GetSQLPoolsConfiguration

fabric/792 reads the configuration without changing it.

Choose Fabric 792 when: you only need to see the current pools.

### Fabric 662 — SQLAuditSettings_UpdateSQLAuditSettings

fabric/662 changes SQL audit settings on one warehouse, not workspace SQL pools.

Choose Fabric 662 when: you need to change a warehouse's auditing.

### Fabric 666 — Items_UpdateWarehouse

fabric/666 updates one warehouse's name or description, not the SQL pools.

Choose Fabric 666 when: you need to rename a warehouse.
