---
plane: OneLake
spotultra_id: "14"
operation_id: BlockBlob_UploadBlobFromUrl
capability: onelake/storage-blob/put-blob-from-url-block-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---
# OneLake 14 — BlockBlob_UploadBlobFromUrl

## Use this when

- You need to put blob from url (block blob) on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
