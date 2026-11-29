---
plane: OneLake
spotultra_id: "53"
operation_id: Path_Lease
capability: onelake/storage-dfs/path-lease-break
method: POST
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: disambiguation
---
# OneLake 53 — Path_Lease

## Commonly confused with

### OneLake 11 — BlockBlob_Query

Both share the POST route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 11 is selected by its own captured query/header identity instead.

Choose OneLake 11 when: the task calls for query blob contents.
Choose this operation when: the task calls for path lease — break.

### OneLake 52 — Path_Lease

Both share the POST route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 52 is selected by its own captured query/header identity instead.

Choose OneLake 52 when: the task calls for path lease — acquire.
Choose this operation when: the task calls for path lease — break.
