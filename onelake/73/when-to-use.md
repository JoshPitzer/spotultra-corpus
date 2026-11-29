---
plane: OneLake
spotultra_id: "73"
operation_id: Container_ListBlobHierarchySegment
capability: onelake/storage-blob/container-list-blob-hierarchy-segment
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 73 — Container_ListBlobHierarchySegment

## Use this when

- I want to list a workspace's items and folders in OneLake with a Blob Storage client.
- I need the files directly inside one folder, with subfolders shown as prefixes.
- My code already calls Azure Blob "list blobs" with a delimiter and I want it to work against OneLake.
- I want to walk a lakehouse folder tree one level at a time.
