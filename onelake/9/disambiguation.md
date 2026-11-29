---
plane: OneLake
spotultra_id: "9"
operation_id: OneLakeStorage_HeadContainerProperties
capability: onelake/storage-blob/get-container-properties-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 9 — OneLakeStorage_HeadContainerProperties

## Commonly confused with

### OneLake 7 — OneLakeStorage_HeadContainerAcl

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 7 is selected by its own captured query/header identity instead.

Choose OneLake 7 when: the task calls for get container acl (head).
Choose this operation when: the task calls for get container properties (head).

### OneLake 8 — OneLakeStorage_HeadContainerMetadata

Both share the HEAD route `/{workspaceGUID}`. This operation is selected by its own captured query/header identity; OneLake 8 is selected by its own captured query/header identity instead.

Choose OneLake 8 when: the task calls for get container metadata (head).
Choose this operation when: the task calls for get container properties (head).
