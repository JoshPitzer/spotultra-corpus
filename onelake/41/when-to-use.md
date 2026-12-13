---
plane: OneLake
spotultra_id: "41"
operation_id: Blob_SetTier
capability: onelake/storage-blob/set-blob-tier
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---
# OneLake 41 — Blob_SetTier

## Use this when

- You need to set a file in OneLake to the `Hot`, `Cool` or `Cold` tier (OneLake rejects `Archive`).
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
