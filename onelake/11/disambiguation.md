---
plane: OneLake
spotultra_id: "11"
operation_id: BlockBlob_Query
capability: onelake/storage-blob/query-blob-contents
method: POST
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 11 — BlockBlob_Query

## Commonly confused with

### OneLake 52 — Path_Lease

Both share the POST route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 52 is selected by its own captured query/header identity instead.

Choose OneLake 52 when: the task calls for path lease — acquire.
Choose this operation when: the task calls for query blob contents.

### OneLake 53 — Path_Lease

Both share the POST route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 53 is selected by its own captured query/header identity instead.

Choose OneLake 53 when: the task calls for path lease — break.
Choose this operation when: the task calls for query blob contents.
