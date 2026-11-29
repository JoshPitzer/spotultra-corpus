---
plane: OneLake
spotultra_id: "50"
operation_id: Path_Update
capability: onelake/storage-dfs/path-update-flush-data-action-flush
method: PATCH
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: disambiguation
---
# OneLake 50 — Path_Update

## Commonly confused with

### OneLake 49 — Path_Update

Both share the PATCH route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 49 is selected by its own captured query/header identity instead.

Choose OneLake 49 when: the task calls for path update — append data (action=append).
Choose this operation when: the task calls for path update — flush data (action=flush).

### OneLake 51 — Path_Update

Both share the PATCH route `/{workspaceGUID}/{itemGUID}/{itemRelativePath}`. This operation is selected by its own captured query/header identity; OneLake 51 is selected by its own captured query/header identity instead.

Choose OneLake 51 when: the task calls for path update — set properties (action=setproperties).
Choose this operation when: the task calls for path update — flush data (action=flush).
