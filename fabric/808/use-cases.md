---
plane: Fabric
spotultra_id: "808"
operation_id: SQLPools_UpdateSQLPoolsConfiguration
capability: warehouse/sql-pools-configuration/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 808 — SQLPools_UpdateSQLPoolsConfiguration

## 1. Separating reporting from ETL

A workspace admin calls this operation with `customSQLPoolsEnabled` true and two pools: one classified by application name for the reporting tool at 60 percent, and a default pool at 40 percent for everything else.

## 2. Adding a pool without losing others

An admin reads the current pools with fabric/792, appends a new read-optimised pool, adjusts percentages so they total no more than 100, and sends the whole list with this operation.

## 3. Pausing the configuration

During an investigation, an admin calls this operation with only `customSQLPoolsEnabled` false; later they set it to true again and the saved pools come back.
