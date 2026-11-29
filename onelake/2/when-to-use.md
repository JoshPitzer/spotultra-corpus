---
plane: OneLake
spotultra_id: "2"
operation_id: BlockBlob_GetBlockList
capability: onelake/storage-blob/get-block-list
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 2 — BlockBlob_GetBlockList

## Use this when

- You need to get block list on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
