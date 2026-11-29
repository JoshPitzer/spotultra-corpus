---
plane: OneLake
spotultra_id: "19"
operation_id: BlockBlob_StageBlock
capability: onelake/storage-blob/stage-block
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---
# OneLake 19 — BlockBlob_StageBlock

## Use this when

- You need to stage block on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
