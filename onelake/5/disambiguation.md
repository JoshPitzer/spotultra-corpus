---
plane: OneLake
spotultra_id: "5"
operation_id: Blob_GetTags
capability: onelake/storage-blob/get-blob-tags
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 5 — Blob_GetTags

## Commonly confused with

### OneLake 2 — BlockBlob_GetBlockList

Both share the GET route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 2 is selected by its own captured query/header identity instead.

Choose OneLake 2 when: the task calls for get block list.
Choose this operation when: the task calls for get blob tags.

### OneLake 3 — OneLakeStorage_GetBlobMetadata

Both share the GET route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 3 is selected by its own captured query/header identity instead.

Choose OneLake 3 when: the task calls for get blob metadata (get).
Choose this operation when: the task calls for get blob tags.
