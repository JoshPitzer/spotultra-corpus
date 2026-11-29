---
plane: OneLake
spotultra_id: "13"
operation_id: AppendBlob_Create
capability: onelake/storage-blob/put-blob-append-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: disambiguation
---
# OneLake 13 — AppendBlob_Create

## Commonly confused with

### OneLake 14 — BlockBlob_UploadBlobFromUrl

Both share the PUT route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 14 is selected by its own captured query/header identity instead.

Choose OneLake 14 when: the task calls for put blob from url (block blob).
Choose this operation when: the task calls for put blob (append blob).

### OneLake 15 — BlockBlob_Upload

Both share the PUT route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 15 is selected by its own captured query/header identity instead.

Choose OneLake 15 when: the task calls for put blob (block blob).
Choose this operation when: the task calls for put blob (append blob).
