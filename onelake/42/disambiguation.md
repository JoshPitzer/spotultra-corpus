---
plane: OneLake
spotultra_id: "42"
operation_id: Path_Delete
capability: onelake/storage-dfs/delete
method: DELETE
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: disambiguation
---
# OneLake 42 — Path_Delete

## Commonly confused with

### OneLake 1 — Blob_DeleteImmutabilityPolicy

Both share the DELETE route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 1 is selected by its own captured query/header identity instead.

Choose OneLake 1 when: the task calls for delete blob immutability policy.
Choose this operation when: the task calls for delete.
