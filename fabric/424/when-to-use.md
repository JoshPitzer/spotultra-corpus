---
plane: Fabric
spotultra_id: "424"
operation_id: Tables_Load_Schema_Table_(beta)
capability: lakehouse/tables/load-schema-table
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 424 — Tables_Load_Schema_Table_(beta)

## Use this when

- You have a table organized under a named schema in a schema-enabled lakehouse, and you need to load new data into it from a file or folder.
- You want to overwrite a schema-scoped table's contents entirely with a fresh data file.
- You want to append newly landed data to a schema-scoped table without disturbing what's already there.
- You're loading data from a folder of files, possibly including files nested in subfolders, into a table that belongs to a specific schema.
- You're loading CSV or Parquet data into a schema-scoped table and need to specify format details like a header row or delimiter.
- You're comfortable using a beta API and are willing to explicitly opt in to it to work with a schema-organized lakehouse table.
