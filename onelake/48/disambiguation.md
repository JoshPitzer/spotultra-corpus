---
plane: OneLake
spotultra_id: "48"
operation_id: FileSystem_GetProperties
capability: onelake/storage-dfs/filesystem-get-properties
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 48 — FileSystem_GetProperties

## Commonly confused with

### OneLake 7 — OneLakeStorage_HeadContainerAcl

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 7 is selected by its own captured query/header identity instead.

Choose OneLake 7 when: the task calls for get container acl (head).
Choose this operation when: the task calls for filesystem - get properties.

### OneLake 8 — OneLakeStorage_HeadContainerMetadata

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 8 is selected by its own captured query/header identity instead.

Choose OneLake 8 when: the task calls for get container metadata (head).
Choose this operation when: the task calls for filesystem - get properties.
