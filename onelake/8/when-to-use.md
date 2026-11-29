---
plane: OneLake
spotultra_id: "8"
operation_id: OneLakeStorage_HeadContainerMetadata
capability: onelake/storage-blob/get-container-metadata-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 8 — OneLakeStorage_HeadContainerMetadata

## Use this when

- You need to get container metadata (head) on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
