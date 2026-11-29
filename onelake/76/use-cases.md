---
plane: OneLake
spotultra_id: "76"
operation_id: OneLakeIceberg_CreateTable
capability: onelake/table-iceberg/create-table
method: POST
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables
host: onelake.table.fabric.microsoft.com
is_write: true
document: use-cases
---

# OneLake 76 — OneLakeIceberg_CreateTable

## 1. Create and fill a native Iceberg table

A data engineer gets the catalog prefix with onelake/71 and checks with onelake/75 that `dbo/web_events` is free. They create it with onelake/76, fetch write credentials with onelake/79, have their Iceberg client write the data files to OneLake, and commit the new snapshot with onelake/77.

## 2. Provision tables for a test environment

A test harness creates a set of empty tables with onelake/76 at the start of a run, using distinct names, and drops them with onelake/78 at the end.

## 3. Describe the new table

After creating a table with onelake/76, a catalog team adds a business description and owner tags with onelake/82 so the table is documented from the start.
