---
plane: Fabric
spotultra_id: "808"
operation_id: SQLPools_UpdateSQLPoolsConfiguration
capability: warehouse/sql-pools-configuration/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 808 — SQLPools_UpdateSQLPoolsConfiguration

## Use this when

- I want to turn on custom SQL pools so different workloads get separate shares of warehouse resources.
- I want to add, remove or resize a SQL pool.
- I want requests from a particular application or statement type routed to a specific pool.
- I want to switch custom SQL pools off temporarily without losing their definitions.
