---
plane: OneLake
spotultra_id: "8"
operation_id: OneLakeStorage_HeadContainerMetadata
capability: onelake/storage-blob/get-container-metadata-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 8 — OneLakeStorage_HeadContainerMetadata

## Commonly confused with

### OneLake 7 — OneLakeStorage_HeadContainerAcl

Retired: OneLake rejects container access-policy reads (`400` at workspace level, `404` `UnsupportedOperation` at item level), because Fabric manages permissions, so it is not an operation to call. It is listed only because it shares this operation's HEAD route `/{workspaceGUID}`.

Choose this operation when: the task calls for get container metadata (head).

### OneLake 9 — OneLakeStorage_HeadContainerProperties

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 9 is selected by its own captured query/header identity instead.

Choose OneLake 9 when: the task calls for get container properties (head).
Choose this operation when: the task calls for get container metadata (head).
