---
plane: Fabric
spotultra_id: "305"
operation_id: Folders_DeleteFolder
capability: workspaces-folders/folders/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 305 — Folders_DeleteFolder

## Commonly confused with

### Fabric 306 — Folders_GetFolder

The sibling reads a folder without removing it; this operation removes it permanently.

Choose Fabric 306 when: the person just wants to see a folder's current details, not remove it.
Choose this operation when: the person wants the folder permanently gone from the workspace.

### Fabric 307 — Folders_UpdateFolder

The sibling edits a folder's display name in place; this operation removes the folder entirely rather than changing it.

Choose Fabric 307 when: the person wants the folder to keep existing but with a different name.
Choose this operation when: the person wants the folder itself to no longer exist.

### Fabric 308 — Folders_MoveFolder

The sibling relocates a folder to a new parent folder; this operation removes it rather than relocating it.

Choose Fabric 308 when: the person wants the folder to keep existing but sit under a different parent.
Choose this operation when: the person wants the folder removed, not relocated.

### Fabric 303 — Folders_ListFolders

The sibling reads the collection of folders in a workspace; this operation removes one member of it.

Choose Fabric 303 when: the person wants to see the folders that exist, not remove one.
Choose this operation when: the person has one specific empty folder they want deleted.

### Fabric 304 — Folders_CreateFolder

The sibling brings a folder into existence — the opposite lifecycle direction from this operation, which removes one.

Choose Fabric 304 when: the person wants a new folder added to the workspace.
Choose this operation when: the person wants an existing empty folder taken away.
