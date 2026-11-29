---
plane: OneLake
spotultra_id: "44"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/get-properties
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 44 — Path_GetProperties

## Commonly confused with

### OneLake 6 — OneLakeStorage_HeadBlobMetadata

Both share the HEAD route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 6 is selected by its own captured query/header identity instead.

Choose OneLake 6 when: the task calls for get blob metadata (head).
Choose this operation when: the task calls for get properties.

### OneLake 45 — OneLakeStorage_CheckAccess

Both share the HEAD route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 45 is selected by its own captured query/header identity instead.

Choose OneLake 45 when: the task calls for path get properties — check access.
Choose this operation when: the task calls for get properties.
