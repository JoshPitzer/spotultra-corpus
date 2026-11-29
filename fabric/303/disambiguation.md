---
plane: Fabric
spotultra_id: "303"
operation_id: Folders_ListFolders
capability: workspaces-folders/folders/list
method: GET
path: /v1/workspaces/{workspaceId}/folders
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 303 — Folders_ListFolders

## Commonly confused with

### Fabric 304 — Folders_CreateFolder

The sibling creates a new folder in the workspace; it does not read the existing collection.

Choose Fabric 304 when: the person wants to bring a new folder into existence in the workspace.
Choose this operation when: the person wants to see the folders that already exist in the workspace.

### Fabric 306 — Folders_GetFolder

The sibling reads the properties of exactly one folder identified by its ID, not the whole collection.

Choose Fabric 306 when: the person already knows which single folder they want and just needs its details.
Choose this operation when: the person wants to see the set of folders in a workspace, or browse/search across them.

### Fabric 307 — Folders_UpdateFolder

The sibling edits an existing folder's properties (its display name); it does not read the collection.

Choose Fabric 307 when: the person wants to change a folder's name.
Choose this operation when: the person wants to view the folders that exist, not change any of them.

### Fabric 305 — Folders_DeleteFolder

The sibling removes an existing folder; it does not read the collection.

Choose Fabric 305 when: the person wants to permanently remove a folder from the workspace.
Choose this operation when: the person wants to see what folders exist, not remove any of them.

### Fabric 308 — Folders_MoveFolder

The sibling relocates an existing folder to a different parent folder within the workspace; it does not read the collection.

Choose Fabric 308 when: the person wants to change where a folder sits in the hierarchy.
Choose this operation when: the person wants to view the current folders and their hierarchy, not change any folder's position.
