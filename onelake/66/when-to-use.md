---
plane: OneLake
spotultra_id: "66"
operation_id: OneLakeDelta_TableExists
capability: onelake/table-delta/table-exists-head
method: HEAD
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 66 — OneLakeDelta_TableExists

## Use this when

- You need to table exists (head) on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Iceberg REST Catalog or Unity Catalog wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its onelake.table.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
