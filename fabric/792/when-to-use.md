---
plane: Fabric
spotultra_id: "792"
operation_id: SQLPools_GetSQLPoolsConfiguration
capability: warehouse/sql-pools-configuration/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 792 — SQLPools_GetSQLPoolsConfiguration

## Use this when

- I want to see whether custom SQL pools are turned on for a workspace.
- I need to know how warehouse resources are split between SQL pools.
- I want to check which applications or statement types are routed to which pool.
- I am about to change the SQL pools and need the current pool list, since an update deletes any pool I leave out.
