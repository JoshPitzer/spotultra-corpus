---
plane: OneLake
spotultra_id: "3"
operation_id: OneLakeStorage_GetBlobMetadata
capability: onelake/storage-blob/get-blob-metadata-get
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 3 — OneLakeStorage_GetBlobMetadata

## Commonly confused with

### OneLake 2 — BlockBlob_GetBlockList

Both share the GET route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 2 is selected by its own captured query/header identity instead.

Choose OneLake 2 when: the task calls for get block list.
Choose this operation when: the task calls for get blob metadata (get).

### OneLake 4 — PageBlob_GetPageRanges

Both share the GET route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 4 is selected by its own captured query/header identity instead.

Choose OneLake 4 when: the task calls for get page ranges / get page ranges diff.
Choose this operation when: the task calls for get blob metadata (get).
