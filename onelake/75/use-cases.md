---
plane: OneLake
spotultra_id: "75"
operation_id: OneLakeIceberg_TableExists
capability: onelake/table-iceberg/check-table
method: HEAD
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 75 — OneLakeIceberg_TableExists

## 1. Create a table only if it is missing

A job gets the catalog prefix with onelake/71 and calls onelake/75 for `dbo/daily_orders`. On `404` it creates the table with onelake/76; on `204` it moves on to committing updates with onelake/77.

## 2. Guard a cleanup step

Before dropping a scratch table with onelake/78, a cleanup script calls onelake/75 so that a table already removed is reported as such rather than as an error.

## 3. Health check after a load

After a nightly load, a monitor calls onelake/75 for each expected table and alerts on any `404`.
