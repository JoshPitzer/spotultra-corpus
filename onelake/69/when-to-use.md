---
plane: OneLake
spotultra_id: "69"
operation_id: OneLakeIceberg_GetNamespace
capability: onelake/table-iceberg/get-namespace
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 69 — OneLakeIceberg_GetNamespace

## Use this when

- You need to get namespace on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Iceberg REST Catalog or Unity Catalog wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its onelake.table.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
