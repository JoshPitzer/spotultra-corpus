---
plane: Fabric
spotultra_id: "308"
operation_id: Folders_MoveFolder
capability: workspaces-folders/folders/move
method: POST
path: /v1/workspaces/{workspaceId}/folders/{folderId}/move
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 308 — Folders_MoveFolder

## Commonly confused with

### Fabric 307 — Folders_UpdateFolder

The sibling edits a folder's general properties — its request body accepts only `displayName` — while this operation is a dedicated endpoint specifically for changing which parent folder it sits under; the sibling's request body has no field for location, and this operation's request body has no field for the display name.

Choose Fabric 307 when: the person wants to rename a folder, not move it.
Choose this operation when: the person wants to change which parent folder a folder sits under, not its name.

### Fabric 306 — Folders_GetFolder

The sibling reads a folder without relocating it; this operation changes its location.

Choose Fabric 306 when: the person just wants to see a folder's current parent, not change it.
Choose this operation when: the person wants the folder actually relocated to a different parent.

### Fabric 305 — Folders_DeleteFolder

The sibling removes a folder entirely; this operation relocates it but keeps it intact.

Choose Fabric 305 when: the person wants the folder gone from the workspace altogether.
Choose this operation when: the person wants the folder to keep existing, just under a different parent.

### Fabric 303 — Folders_ListFolders

The sibling reads the collection of folders in a workspace; this operation changes one member's position within the hierarchy.

Choose Fabric 303 when: the person wants to see the folders and their current arrangement, not change it.
Choose this operation when: the person has one specific folder they want relocated.

### Fabric 304 — Folders_CreateFolder

The sibling brings a new folder into existence at a chosen location; this operation changes the location of a folder that already exists.

Choose Fabric 304 when: the person wants a brand new folder created, optionally at a chosen starting location.
Choose this operation when: the person wants an existing folder relocated to a different parent.
