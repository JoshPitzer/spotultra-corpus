---
plane: OneLake
spotultra_id: "77"
operation_id: OneLakeIceberg_CommitTable
capability: onelake/table-iceberg/commit-table-updates
method: POST
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: true
document: use-cases
---

# OneLake 77 — OneLakeIceberg_CommitTable

## 1. Append data to a native Iceberg table

An ingestion job loads `dbo/web_events` with onelake/67 to learn its current state, gets credentials with onelake/79, writes new Parquet and manifest files to OneLake, and commits a new snapshot with onelake/77, with a requirement on the table state it read, so a concurrent writer causes a `409` instead of lost data.

## 2. Set a table property

An administrator sets a property on a native Iceberg table with onelake/77, using an `assert-table-uuid` requirement and a `set-properties` update, then reads the result back with onelake/67.

## 3. Retry after a conflict

A writer gets `409` from onelake/77, reloads the table with onelake/67, rebuilds its change on the new state and commits again.
