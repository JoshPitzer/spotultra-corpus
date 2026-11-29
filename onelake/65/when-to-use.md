---
plane: OneLake
spotultra_id: "65"
operation_id: OneLakeDelta_SchemaExists
capability: onelake/table-delta/schema-exists-head
method: HEAD
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/schemas/{schema}
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 65 — OneLakeDelta_SchemaExists

## Use this when

- You need to schema exists (head) on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Iceberg REST Catalog or Unity Catalog wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its onelake.table.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
