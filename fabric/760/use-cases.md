---
plane: Fabric
spotultra_id: "760"
operation_id: Discovery_ListTables
capability: mirroring/discovery/list-tables
method: GET
path: /v1/workspaces/{workspaceId}/catalogmirroring/tables
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 760 — Discovery_ListTables

## 1. Selecting tables for partial mirroring

An analyst wants three tables from a large Iceberg catalog. They find the selectable scope with `fabric/759`, call `fabric/760` with that scope and the `connectionId`, and copy each chosen table's `name` and `fullyQualifiedScope` into the mounted tables of the definition sent with `fabric/456`.

## 2. Checking that a new source table is visible

A table was just added to the source catalog. Before refreshing the mirror with `fabric/828`, an engineer calls `fabric/760` for the scope to confirm the new table is visible through the connection.

## 3. Auditing what a scope contains

A governance reviewer pages through `fabric/760` for each scope used by the workspace's mirrored catalogs and compares the list with the per-table status from `fabric/781` to see which source tables are not mirrored.
