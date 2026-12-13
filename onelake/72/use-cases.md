---
plane: OneLake
spotultra_id: "72"
operation_id: FileSystem_ListPaths
capability: onelake/storage-dfs/filesystem-list-paths
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 72 — FileSystem_ListPaths

## 1. Inventory the files in a lakehouse folder

A data engineer wants a list of every file under a lakehouse's `Files/landing` folder. They call onelake/72 with `directory` set to that folder and `recursive=true`, then pass each returned path to onelake/44 to check its size and last-modified time.

## 2. Find a file and read it

An agent knows only the workspace and roughly where a CSV file sits. It lists one level at a time with onelake/72 (`recursive=false`), narrowing the `directory` until it finds the file, then downloads it with onelake/43.

## 3. Browse a workspace from a storage tool

A team uses an ADLS Gen2 client to browse OneLake. The client first lists the caller's workspaces with fabric/106 (or, with only a Storage token, onelake/83, whose entries carry the workspace id) to pick one, then calls onelake/72 at the workspace root with `recursive=false` to show its items as top-level folders.
