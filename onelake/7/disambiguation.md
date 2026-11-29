---
plane: OneLake
spotultra_id: "7"
operation_id: OneLakeStorage_HeadContainerAcl
capability: onelake/storage-blob/get-container-acl-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 7 — OneLakeStorage_HeadContainerAcl

## Commonly confused with

### OneLake 8 — OneLakeStorage_HeadContainerMetadata

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 8 is selected by its own captured query/header identity instead.

Choose OneLake 8 when: the task calls for get container metadata (head).
Choose this operation when: the task calls for get container acl (head).

### OneLake 9 — OneLakeStorage_HeadContainerProperties

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 9 is selected by its own captured query/header identity instead.

Choose OneLake 9 when: the task calls for get container properties (head).
Choose this operation when: the task calls for get container acl (head).
