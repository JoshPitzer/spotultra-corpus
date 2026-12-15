---
plane: OneLake
spotultra_id: "49"
operation_id: Path_Update
capability: onelake/storage-dfs/path-update-append-data-action-append
method: PATCH
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---
# OneLake 49 — Path_Update

## Use this when

- You need to stage bytes at a known offset in a DFS-compatible OneLake file.
- For a new file, start with onelake/61. For an existing file, check its write history before appending. A successful read alone does not establish DFS compatibility.
- If an earlier onelake/15 upload created or replaced the file, keep the original intact and use a fresh DFS path for the staged upload.
