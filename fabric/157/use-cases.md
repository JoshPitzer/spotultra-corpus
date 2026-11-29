---
plane: Fabric
spotultra_id: "157"
operation_id: Discovery_DiscoverTables
capability: mirroring/discovery/discover-tables
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 157 — Discovery_DiscoverTables

## 1. Picking exactly which tables to mirror

After narrowing down to a specific catalog and schema in a Databricks workspace, someone wants to see the tables available so they can decide which ones to mirror into Fabric. Discovering tables for that catalog/schema pair returns the list to choose from.

## 2. Checking a table's storage format before mirroring

An engineer wants to confirm a table's `dataSourceFormat` and `tableType` (managed vs. external) before including it in a mirroring configuration. Discovering tables for the schema surfaces these details for each table.

## 3. Confirming a table exists before referencing it

A configuration references a table by name within a known catalog and schema, and someone wants to verify it's actually present before finalizing the setup. Discovering tables for that schema confirms whether the table appears in the results.
