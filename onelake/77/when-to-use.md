---
plane: OneLake
spotultra_id: "77"
operation_id: OneLakeIceberg_CommitTable
capability: onelake/table-iceberg/commit-table-updates
method: POST
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: true
document: when-to-use
---

# OneLake 77 — OneLakeIceberg_CommitTable

## Use this when

- I've written new data files for an Iceberg table and need to commit the snapshot.
- I want to change a native Iceberg table's properties or schema through the catalog.
- My Iceberg client needs a commit endpoint for a table stored in OneLake.
- I need an update that fails if someone else changed the table first.
