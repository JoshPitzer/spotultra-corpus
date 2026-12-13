---
plane: OneLake
spotultra_id: "73"
operation_id: Container_ListBlobHierarchySegment
capability: onelake/storage-blob/container-list-blob-hierarchy-segment
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 73 — Container_ListBlobHierarchySegment

## Commonly confused with

### OneLake 72 — FileSystem_ListPaths

The same workspace listing through the DFS interface: a JSON `paths` array, with `directory` and `recursive` instead of `prefix` and `delimiter`.

Choose OneLake 72 when: your client speaks the ADLS Gen2 DFS API, or you want a recursive listing in one call below an item path.

### OneLake 85 — Container_ListBlobs

The same Blob list request without a `delimiter`: a flat listing of every file and folder below the prefix, at all depths. OneLake requires its `prefix` to begin with an item id, so it cannot list the workspace root.

Choose OneLake 85 when: you want every file below an item path in one listing.
Choose this operation when: you want one folder level, or the items of a workspace.

### OneLake 83 — Service_ListContainers

Lists the workspaces themselves (one container per workspace, with the workspace id in its metadata), not the contents of one.

Choose OneLake 83 when: you don't yet have the workspace id.

### OneLake 9 — OneLakeStorage_HeadContainerProperties

Same route with `restype=container`, but HEAD: it returns the workspace container's properties and lists nothing.

Choose OneLake 9 when: you only need to confirm the workspace or read its container properties.

### OneLake 44 — Path_GetProperties

Returns the properties of one file or folder whose path you already know.

Choose OneLake 44 when: you want details about a single path rather than a listing.
