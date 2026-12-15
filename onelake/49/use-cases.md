---
plane: OneLake
spotultra_id: "49"
operation_id: Path_Update
capability: onelake/storage-dfs/path-update-append-data-action-append
method: PATCH
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---
# OneLake 49 — Path_Update

## 1. Start a staged upload

Create a fresh file with onelake/61. Append the first five bytes at position 0. After HTTP 202, append the next three bytes at position 5. Count decoded bytes even if the request input is Base64. Flush at position 8 with onelake/50, then read the file with onelake/43.

## 2. Diagnose InvalidAppendOperation

A file uploaded by onelake/15 may be readable but reject DFS append with HTTP 409. If the task requires DFS writes, use a new path and stage the complete intended contents there, including any original bytes that must be retained.
