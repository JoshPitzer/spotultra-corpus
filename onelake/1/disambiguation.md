---
plane: OneLake
spotultra_id: "1"
operation_id: Blob_DeleteImmutabilityPolicy
capability: onelake/storage-blob/delete-blob-immutability-policy
method: DELETE
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: disambiguation
---
# OneLake 1 — Blob_DeleteImmutabilityPolicy

## Commonly confused with

### OneLake 42 — Path_Delete

Both share the DELETE route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 42 is selected by its own captured query/header identity instead.

Choose OneLake 42 when: the task calls for delete.
Choose this operation when: the task calls for delete blob immutability policy.
