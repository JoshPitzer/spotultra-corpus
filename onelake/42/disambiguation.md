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

Retired: OneLake has no immutability policies and rejects this call with `404` `UnsupportedOperation`, so it is not an operation to call. It is listed only because it shares this operation's DELETE route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`.

Choose this operation when: the task calls for delete.
