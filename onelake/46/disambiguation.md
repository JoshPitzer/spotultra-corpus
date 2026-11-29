---
plane: OneLake
spotultra_id: "46"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/path-get-properties-get-access-control-list-action-getaccesscontrol
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 46 — Path_GetProperties

## Commonly confused with

### OneLake 6 — OneLakeStorage_HeadBlobMetadata

Both share the HEAD route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 6 is selected by its own captured query/header identity instead.

Choose OneLake 6 when: the task calls for get blob metadata (head).
Choose this operation when: the task calls for path get properties — get access control list (action=getaccesscontrol).

### OneLake 44 — Path_GetProperties

Both share the HEAD route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 44 is selected by its own captured query/header identity instead.

Choose OneLake 44 when: the task calls for get properties.
Choose this operation when: the task calls for path get properties — get access control list (action=getaccesscontrol).
