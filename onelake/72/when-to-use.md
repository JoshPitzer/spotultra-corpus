---
plane: OneLake
spotultra_id: "72"
operation_id: FileSystem_ListPaths
capability: onelake/storage-dfs/filesystem-list-paths
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 72 — FileSystem_ListPaths

## Use this when

- I want to see which items, folders and files a workspace holds in OneLake.
- I need every file under a lakehouse's `Files` or `Tables` folder, recursively.
- My tool already speaks the ADLS Gen2 DFS API and I want the same listing call against OneLake.
- I want to find a file's exact path before reading it or checking its properties.
