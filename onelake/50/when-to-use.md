---
plane: OneLake
spotultra_id: "50"
operation_id: Path_Update
capability: onelake/storage-dfs/path-update-flush-data-action-flush
method: PATCH
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---
# OneLake 50 — Path_Update

## Use this when

- You need to commit contiguous data staged by onelake/49 on a DFS-compatible file.
- Keep the workspace, item and path unchanged. Confirm the accepted byte range before flushing.
- If an append failed, address that failure first. A flush cannot recover bytes that were never staged.
