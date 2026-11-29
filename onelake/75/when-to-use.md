---
plane: OneLake
spotultra_id: "75"
operation_id: OneLakeIceberg_TableExists
capability: onelake/table-iceberg/check-table
method: HEAD
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 75 — OneLakeIceberg_TableExists

## Use this when

- I want to know whether a table already exists before I create it.
- My Iceberg client checks table existence before loading or dropping a table.
- I need a quick yes-or-no answer about a table without downloading its metadata.
