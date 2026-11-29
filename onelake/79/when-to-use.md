---
plane: OneLake
spotultra_id: "79"
operation_id: OneLakeIceberg_LoadCredentials
capability: onelake/table-iceberg/load-table-credentials
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}/credentials
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 79 — OneLakeIceberg_LoadCredentials

## Use this when

- My Iceberg client needs short-lived storage credentials to write a table's data files to OneLake.
- I want a SAS for one table's location without loading the whole table metadata.
- My credentials for a table are about to expire and I need fresh ones.
- I'm configuring PyIceberg, Snowflake or DuckDB to use vended credentials with OneLake.
