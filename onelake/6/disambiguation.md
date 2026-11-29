---
plane: OneLake
spotultra_id: "6"
operation_id: OneLakeStorage_HeadBlobMetadata
capability: onelake/storage-blob/get-blob-metadata-head
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 6 — OneLakeStorage_HeadBlobMetadata

## Commonly confused with

### OneLake 44 — Path_GetProperties

Both share the HEAD route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 44 is selected by its own captured query/header identity instead.

Choose OneLake 44 when: the task calls for get properties.
Choose this operation when: the task calls for get blob metadata (head).

### OneLake 45 — OneLakeStorage_CheckAccess

Both share the HEAD route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 45 is selected by its own captured query/header identity instead.

Choose OneLake 45 when: the task calls for path get properties — check access.
Choose this operation when: the task calls for get blob metadata (head).
