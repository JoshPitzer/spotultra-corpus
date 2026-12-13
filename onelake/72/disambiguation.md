---
plane: OneLake
spotultra_id: "72"
operation_id: FileSystem_ListPaths
capability: onelake/storage-dfs/filesystem-list-paths
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 72 — FileSystem_ListPaths

## Commonly confused with

### OneLake 73 — Container_ListBlobHierarchySegment

The same workspace listing through the Blob interface: an XML response, with a `delimiter` to group entries into virtual folders and a `prefix` to narrow them.

Choose OneLake 73 when: your client speaks the Blob API, or you want results grouped by a delimiter rather than a DFS path listing.

### OneLake 84 — Service_ListFileSystems

Lists the workspaces themselves as filesystems (names and last-modified times), not the contents of one.

Choose OneLake 84 when: you want the names of the workspaces in OneLake rather than what one holds.

### OneLake 48 — FileSystem_GetProperties

Same route and `resource=filesystem`, but HEAD: it returns the workspace's properties in headers and lists nothing.

Choose OneLake 48 when: you only need the workspace-level properties, not its contents.

### OneLake 43 — Path_Read

Reads the contents of one file; it does not list anything.

Choose OneLake 43 when: you already know the file's path and want its bytes.

### Fabric 343 — Items_ListItems

Lists a workspace's Fabric items with their ids, types and display names through the Fabric REST API, not through storage.

Choose Fabric 343 when: you want the items as Fabric objects rather than as folders and files.
