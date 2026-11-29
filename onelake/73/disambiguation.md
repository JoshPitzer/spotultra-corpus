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

Choose OneLake 72 when: your client speaks the ADLS Gen2 DFS API, or you want a recursive listing in one call.

### OneLake 9 — OneLakeStorage_HeadContainerProperties

Same route with `restype=container`, but HEAD: it returns the workspace container's properties and lists nothing.

Choose OneLake 9 when: you only need to confirm the workspace or read its container properties.

### OneLake 44 — Path_GetProperties

Returns the properties of one file or folder whose path you already know.

Choose OneLake 44 when: you want details about a single path rather than a listing.
