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

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 7 is selected by its own captured query/header identity instead.

Choose OneLake 7 when: the task calls for get container acl (head).
Choose this operation when: the task calls for get container metadata (head).

### OneLake 9 — OneLakeStorage_HeadContainerProperties

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 9 is selected by its own captured query/header identity instead.

Choose OneLake 9 when: the task calls for get container properties (head).
Choose this operation when: the task calls for get container metadata (head).
