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

Retired: OneLake rejects container access-policy reads (`400` at workspace level, `404` `UnsupportedOperation` at item level), because Fabric manages permissions, so it is not an operation to call. It is listed only because it shares this operation's HEAD route `/{workspaceGUID}`.

Choose this operation when: the task calls for filesystem - get properties.

### OneLake 8 — OneLakeStorage_HeadContainerMetadata

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 8 is selected by its own captured query/header identity instead.

Choose OneLake 8 when: the task calls for get container metadata (head).
Choose this operation when: the task calls for filesystem - get properties.
