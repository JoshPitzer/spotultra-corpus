---
plane: OneLake
spotultra_id: "73"
operation_id: Container_ListBlobHierarchySegment
capability: onelake/storage-blob/container-list-blob-hierarchy-segment
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 73 — Container_ListBlobHierarchySegment

## 1. List one folder level with a Blob client

An application built on the Blob API needs the contents of a lakehouse's `Files` folder. It calls onelake/73 with `delimiter=/` and `prefix` set to the item's `Files/` folder, shows the returned folders, and repeats the call with a deeper `prefix` when the user opens one.

## 2. Check a file found in the listing

A script lists a folder with onelake/73, picks the newest file from the results, and calls onelake/44 to confirm its size and properties before downloading it with onelake/43.

## 3. Confirm a workspace before listing it

A tool calls onelake/9 to check that the workspace exists as a container, then lists its items with onelake/73 at the workspace root.
