---
plane: OneLake
spotultra_id: "60"
operation_id: Path_Create
capability: onelake/storage-dfs/path-create-create-directory-resource-directory
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---
# OneLake 60 — Path_Create

## Use this when

- You need to path create — create directory (resource=directory) on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
