---
plane: Fabric
spotultra_id: "792"
operation_id: SQLPools_GetSQLPoolsConfiguration
capability: warehouse/sql-pools-configuration/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 792 — SQLPools_GetSQLPoolsConfiguration

## 1. Reviewing resource allocation

A workspace admin calls this operation and sees two pools, one at 70 percent for reporting tools and one at 30 percent for ETL, and confirms the totals stay within 100.

## 2. Preparing an update

Before adding a new pool, an admin reads the configuration with this operation, adds the new pool to the returned list, and sends the full list with fabric/808 so no existing pool is dropped.

## 3. Troubleshooting slow queries

Users of one tool report slow queries. An engineer reads the configuration with this operation and finds the tool's application name matched by a classifier on a small pool, then rebalances with fabric/808.
