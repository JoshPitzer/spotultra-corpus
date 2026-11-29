---
plane: OneLake
spotultra_id: "64"
operation_id: OneLakeDelta_ListTables
capability: onelake/table-delta/list-tables
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 64 — OneLakeDelta_ListTables

## Use this when

- You need the tables of a lakehouse that has schemas enabled, one schema at a time; Fabric 425 (`Tables_ListTables`) refuses such a lakehouse.
- You need the tables of one named schema of a lakehouse.
- You need every table of a schema-enabled lakehouse: list the schemas with OneLake 62 (`OneLakeDelta_ListSchemas`), then call this for each schema.
- You need to list tables on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Iceberg REST Catalog or Unity Catalog wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its onelake.table.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
