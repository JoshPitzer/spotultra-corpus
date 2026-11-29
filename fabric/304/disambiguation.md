---
plane: Fabric
spotultra_id: "304"
operation_id: Folders_CreateFolder
capability: workspaces-folders/folders/create
method: POST
path: /v1/workspaces/{workspaceId}/folders
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 304 — Folders_CreateFolder

## Commonly confused with

### Fabric 303 — Folders_ListFolders

The sibling reads the existing collection of folders in a workspace; it never creates anything.

Choose Fabric 303 when: the person wants to see the folders that already exist in a workspace.
Choose this operation when: the person wants to bring a brand new folder into existence.

### Fabric 306 — Folders_GetFolder

The sibling reads the properties of one existing folder by ID; it never creates anything.

Choose Fabric 306 when: the person wants details about a folder that already exists.
Choose this operation when: the person wants a folder that does not yet exist to be created.

### Fabric 307 — Folders_UpdateFolder

The sibling edits the display name of a folder that already exists; it does not bring a new folder into existence.

Choose Fabric 307 when: the person wants to rename a folder that is already there.
Choose this operation when: the person wants a new folder created, not an existing one changed.

### Fabric 305 — Folders_DeleteFolder

The sibling removes an existing folder — the opposite lifecycle direction from this operation, which adds one.

Choose Fabric 305 when: the person wants a folder taken out of the workspace permanently.
Choose this operation when: the person wants a new folder added to the workspace.

### Fabric 308 — Folders_MoveFolder

The sibling relocates a folder that already exists to a different parent; it does not create a new folder. This operation can place a newly created folder at a chosen parent via `parentFolderId`, but that is choosing where a new folder starts out, not relocating something pre-existing.

Choose Fabric 308 when: the person wants an existing folder moved to a different parent folder.
Choose this operation when: the person wants a brand new folder created, optionally specifying where it starts out in the hierarchy.
