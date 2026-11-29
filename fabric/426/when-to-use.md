---
plane: Fabric
spotultra_id: "426"
operation_id: Tables_LoadTable
capability: lakehouse/tables/load
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 426 — Tables_LoadTable

## Use this when

- You have a data file or folder sitting in a lakehouse's Files area and need to load it into an existing table by that table's name.
- You want to overwrite a table's contents entirely with a fresh data file.
- You want to append newly landed data to a table without disturbing what's already there.
- You're loading data from a folder of files, possibly including files nested in subfolders, into a table.
- You're loading CSV or Parquet data into a table and need to specify format details like a header row or delimiter.
- You're working with a lakehouse table that's addressed directly by its table name, in a lakehouse without schemas. A schema-enabled lakehouse refuses this operation with 400 `UnsupportedOperationForSchemasEnabledLakehouse`; use Fabric 424 there.
