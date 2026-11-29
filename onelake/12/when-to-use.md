---
plane: OneLake
spotultra_id: "12"
operation_id: Service_GetUserDelegationKey
capability: onelake/storage-blob/get-user-delegation-key
method: POST
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 12 — Service_GetUserDelegationKey

## Use this when

- You need to get user delegation key on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
