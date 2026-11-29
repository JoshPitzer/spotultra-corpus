---
plane: OneLake
spotultra_id: "3"
operation_id: OneLakeStorage_GetBlobMetadata
capability: onelake/storage-blob/get-blob-metadata-get
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 3 — OneLakeStorage_GetBlobMetadata

## Use this when

- You need to get blob metadata (get) on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
