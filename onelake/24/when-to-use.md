---
plane: OneLake
spotultra_id: "24"
operation_id: Blob_AbortCopyFromUrl
capability: onelake/storage-blob/abort-copy-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---
# OneLake 24 — Blob_AbortCopyFromUrl

## Use this when

- A copy into OneLake started with onelake/18 still reports `x-ms-copy-status` `pending` on onelake/44, and you need to stop it. Copies from a OneLake source finish within the request, so this is rare.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
