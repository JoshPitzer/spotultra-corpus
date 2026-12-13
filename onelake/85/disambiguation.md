---
plane: OneLake
spotultra_id: "85"
operation_id: Container_ListBlobs
capability: onelake/storage-blob/container-list-blobs
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 85 — Container_ListBlobs

## Commonly confused with

### OneLake 73 — Container_ListBlobHierarchySegment

The same Blob list request with a `delimiter`: it groups entries into virtual folders and lists one level at a time. It also works at the workspace root, where it lists the workspace's items; this operation does not.

Choose OneLake 73 when: you want one folder level, or the items of a workspace.
Choose this operation when: you want every file below an item path in one listing.

### OneLake 72 — FileSystem_ListPaths

The same workspace listing through the DFS interface, as JSON, with `directory` and `recursive` instead of `prefix`. A recursive listing there also needs `directory` to name an item path.

Choose OneLake 72 when: your client speaks the ADLS Gen2 DFS API.
Choose this operation when: your client speaks the Blob API.

### OneLake 44 — Path_GetProperties

Returns the properties of one file or folder whose path you already know.

Choose OneLake 44 when: you want details about a single path rather than a listing.
