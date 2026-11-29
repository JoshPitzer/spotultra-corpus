---
plane: OneLake
spotultra_id: "14"
operation_id: BlockBlob_UploadBlobFromUrl
capability: onelake/storage-blob/put-blob-from-url-block-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: disambiguation
---
# OneLake 14 — BlockBlob_UploadBlobFromUrl

## Commonly confused with

### OneLake 13 — AppendBlob_Create

Both share the PUT route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 13 is selected by its own captured query/header identity instead.

Choose OneLake 13 when: the task calls for put blob (append blob).
Choose this operation when: the task calls for put blob from url (block blob).

### OneLake 15 — BlockBlob_Upload

Both share the PUT route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 15 is selected by its own captured query/header identity instead.

Choose OneLake 15 when: the task calls for put blob (block blob).
Choose this operation when: the task calls for put blob from url (block blob).
