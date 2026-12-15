---
plane: OneLake
spotultra_id: "50"
operation_id: Path_Update
capability: onelake/storage-dfs/path-update-flush-data-action-flush
method: PATCH
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---
# OneLake 50 — Path_Update

## 1. Commit an upload

For a fresh file created by onelake/61, two successful onelake/49 appends of five bytes at offset 0 and three bytes at offset 5 give a flush position of 8. Send no body. After HTTP 200, verify the content with onelake/43.

## 2. Diagnose InvalidFlushOperation

If the file was created or modified through onelake/15, changing the offset cannot fix the Blob and DFS mismatch. Preserve the original file. Use onelake/61 at a fresh path and repeat the intended transfer through onelake/49 before flushing.
