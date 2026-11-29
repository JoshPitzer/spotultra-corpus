---
plane: Fabric
spotultra_id: "425"
operation_id: Tables_ListTables
capability: lakehouse/tables/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 425 — Tables_ListTables

## 1. Building a catalog of tables across lakehouses

A data platform team wants to build an internal catalog listing every table across the organization's lakehouses, including each table's name, format, and storage location. For each lakehouse without schemas they call this operation, paging through results with `continuationToken` until the full list is retrieved. This operation is the right call there because it returns each table's type, location and format in one listing. A schema-enabled lakehouse refuses it, so for those the team lists the schemas with OneLake 62 and each schema's tables with OneLake 64.

## 2. Checking whether a table already exists before loading data

Before kicking off a load job, an engineer wants to confirm whether the target table already exists in the lakehouse, and if so, whether it's Managed or External. They call this operation and scan the returned table names. This operation fits because it's a pure read that surfaces existing tables without needing to attempt the load itself.

## 3. Auditing table formats after a lakehouse migration

Following a migration, a team wants to verify that every table in a lakehouse ended up in the expected format (Delta, for instance) and at the expected OneLake location. They list the lakehouse's tables and compare each entry's `format` and `location` fields against what was expected. This operation is appropriate because it returns exactly that metadata for every table without touching any table's contents.
