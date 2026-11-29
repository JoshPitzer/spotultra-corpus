---
plane: OneLake
spotultra_id: "76"
operation_id: OneLakeIceberg_CreateTable
capability: onelake/table-iceberg/create-table
method: POST
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables
host: onelake.table.fabric.microsoft.com
is_write: true
document: when-to-use
---

# OneLake 76 — OneLakeIceberg_CreateTable

## Use this when

- I want to create a new Iceberg table in a lakehouse schema from an Iceberg client.
- I'm setting up the target table before writing Parquet files and committing them.
- I want a table in OneLake with a given column schema and table properties.
- My tool uses the Iceberg REST Catalog create-table call and I want it to target Fabric.
