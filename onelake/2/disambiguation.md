---
plane: OneLake
spotultra_id: "2"
operation_id: BlockBlob_GetBlockList
capability: onelake/storage-blob/get-block-list
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 2 — BlockBlob_GetBlockList

## Commonly confused with

### OneLake 3 — OneLakeStorage_GetBlobMetadata

Both share the GET route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 3 is selected by its own captured query/header identity instead.

Choose OneLake 3 when: the task calls for get blob metadata (get).
Choose this operation when: the task calls for get block list.

### OneLake 4 — PageBlob_GetPageRanges

Both share the GET route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 4 is selected by its own captured query/header identity instead.

Choose OneLake 4 when: the task calls for get page ranges / get page ranges diff.
Choose this operation when: the task calls for get block list.
