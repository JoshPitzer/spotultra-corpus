---
plane: OneLake
spotultra_id: "46"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/path-get-properties-get-access-control-list-action-getaccesscontrol
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---
# OneLake 46 — Path_GetProperties

## Use this when

- You need to path get properties — get access control list (action=getaccesscontrol) on a file, folder, table, or schema stored in OneLake.
- Your integration is already built against the Azure Blob Storage / Data Lake Storage Gen2 wire surface and you want the identical OneLake-hosted call.
- You are working directly with a Fabric item's OneLake data through its api.onelake.fabric.microsoft.com endpoint rather than through a Fabric item-management API.
