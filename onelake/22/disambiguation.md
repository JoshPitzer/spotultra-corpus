---
plane: OneLake
spotultra_id: "22"
operation_id: AppendBlob_AppendBlockFromUrl
capability: onelake/storage-blob/append-block-from-url
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: disambiguation
---
# OneLake 22 — AppendBlob_AppendBlockFromUrl

## Commonly confused with

### OneLake 13 — AppendBlob_Create

Both share the PUT route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 13 is selected by its own captured query/header identity instead.

Choose OneLake 13 when: the task calls for put blob (append blob).
Choose this operation when: the task calls for append block from url.

### OneLake 14 — BlockBlob_UploadBlobFromUrl

Both share the PUT route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 14 is selected by its own captured query/header identity instead.

Choose OneLake 14 when: the task calls for put blob from url (block blob).
Choose this operation when: the task calls for append block from url.
