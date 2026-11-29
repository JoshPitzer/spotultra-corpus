---
plane: OneLake
spotultra_id: "43"
operation_id: Path_Read
capability: onelake/storage-dfs/read-download
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 43 — Path_Read

## Use this when

- You need to read / download on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
