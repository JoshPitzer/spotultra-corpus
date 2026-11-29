---
plane: OneLake
spotultra_id: "68"
operation_id: OneLakeIceberg_ListTables
capability: onelake/table-iceberg/list-tables
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 68 — OneLakeIceberg_ListTables

## Use this when

- You need to list tables on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Iceberg REST Catalog or Unity Catalog wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its onelake.table.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
