---
plane: OneLake
spotultra_id: "62"
operation_id: OneLakeDelta_ListSchemas
capability: onelake/table-delta/list-schemas
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/schemas
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 62 — OneLakeDelta_ListSchemas

## Use this when

- You need every table of a lakehouse that has schemas enabled: list its schemas here, then each schema's tables with OneLake 64 (`OneLakeDelta_ListTables`). Fabric 425 (`Tables_ListTables`) refuses such a lakehouse.
- You need to know which schemas a lakehouse has.
- You need to list schemas on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Iceberg REST Catalog or Unity Catalog wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its onelake.table.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
