---
plane: Fabric
spotultra_id: "424"
operation_id: Tables_Load_Schema_Table_(beta)
capability: lakehouse/tables/load-schema-table
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 424 — Tables_Load_Schema_Table_(beta)

## 1. Loading a freshly landed CSV into a schema-organized table

A data engineer has organized a lakehouse into schemas to mirror a source database's structure, and a new CSV export has landed in the Files area. They start a load-table operation against the table under its schema, specifying the file's relative path, that it's a CSV with a header row, and that the load should overwrite the table. This operation is the right call because it addresses a table by both its schema and table name, which a schema-enabled lakehouse requires.

## 2. Appending a day's worth of Parquet files to a schema-scoped fact table

A nightly batch job drops a folder of Parquet files into a lakehouse's Files area, destined for a fact table that lives under a specific schema. Instead of replacing the table each night, the job triggers a load in append mode against the schema-scoped table, picking up all files in the folder. This operation fits because it supports appending, folder-based loads, and — critically — targets a table within a named schema.

## 3. Bulk-loading historical data into a newly created schema table

A team has just created a new table under a schema and needs to backfill it with a large folder of historical data files, recursively including files in nested subfolders. They call the load operation with `recursive` set to true and `mode` set to overwrite, pointing at the schema-scoped table. This operation is appropriate because it starts the load as a trackable long-running operation and supports recursive folder loads into a schema-addressed table.
