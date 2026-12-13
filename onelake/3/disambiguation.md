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

Retired: OneLake has no page blobs and rejects page-range reads with `404` `UnsupportedOperation`, so it is not an operation to call. It is listed only because it shares this operation's GET route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`.

Choose this operation when: the task calls for get blob metadata (get).
