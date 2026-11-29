---
plane: OneLake
spotultra_id: "48"
operation_id: FileSystem_GetProperties
capability: onelake/storage-dfs/filesystem-get-properties
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 48 — FileSystem_GetProperties

## Use this when

- You need to filesystem - get properties on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
