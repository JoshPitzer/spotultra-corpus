---
plane: OneLake
spotultra_id: "25"
operation_id: Blob_SetImmutabilityPolicy
capability: onelake/storage-blob/set-blob-immutability-policy
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---
# OneLake 25 — Blob_SetImmutabilityPolicy

## Use this when

- You need to set blob immutability policy on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
