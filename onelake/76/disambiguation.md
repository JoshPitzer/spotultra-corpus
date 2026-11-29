---
plane: OneLake
spotultra_id: "76"
operation_id: OneLakeIceberg_CreateTable
capability: onelake/table-iceberg/create-table
method: POST
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables
host: onelake.table.fabric.microsoft.com
is_write: true
document: disambiguation
---

# OneLake 76 — OneLakeIceberg_CreateTable

## Commonly confused with

### OneLake 77 — OneLakeIceberg_CommitTable

Changes an existing table's metadata, such as adding a snapshot or setting properties; it does not create a table.

Choose OneLake 77 when: the table exists and you want to change it.

### OneLake 75 — OneLakeIceberg_TableExists

Only checks whether a table exists.

Choose OneLake 75 when: you want to know whether the name is taken before creating.

### Fabric 426 — Tables_LoadTable

Loads files into a lakehouse Delta table through the Fabric REST API, creating the table if needed.

Choose Fabric 426 when: you want Fabric to load files into a Delta table rather than create an Iceberg table yourself.
