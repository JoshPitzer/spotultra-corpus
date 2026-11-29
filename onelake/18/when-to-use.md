---
plane: OneLake
spotultra_id: "18"
operation_id: Blob_StartCopyFromUrl
capability: onelake/storage-blob/copy-blob-start-copy-from-url-asynchronous
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---
# OneLake 18 — Blob_StartCopyFromUrl

## Use this when

- You need to copy blob (start copy from url, asynchronous) on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
