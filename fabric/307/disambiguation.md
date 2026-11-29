---
plane: Fabric
spotultra_id: "307"
operation_id: Folders_UpdateFolder
capability: workspaces-folders/folders/update
method: PATCH
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 307 — Folders_UpdateFolder

## Commonly confused with

### Fabric 306 — Folders_GetFolder

The sibling reads a folder's current properties without changing them; this operation changes them.

Choose Fabric 306 when: the person just wants to see a folder's current name or parent, not change anything.
Choose this operation when: the person wants to actually change the folder's display name.

### Fabric 308 — Folders_MoveFolder

The sibling also changes an existing folder, but specifically its parent folder, through a distinct dedicated endpoint whose request body only accepts a target parent — not general property editing like a name change, which this operation handles instead.

Choose Fabric 308 when: the person wants to change which parent folder the folder sits under.
Choose this operation when: the person wants to change the folder's display name, not its position in the hierarchy.

### Fabric 303 — Folders_ListFolders

The sibling reads the collection of folders in a workspace; this operation edits one existing item.

Choose Fabric 303 when: the person wants to see the folders that exist, not change one.
Choose this operation when: the person has one specific folder they want renamed.

### Fabric 304 — Folders_CreateFolder

The sibling brings a new folder into existence; this operation edits one that already exists.

Choose Fabric 304 when: the person wants a brand new folder created.
Choose this operation when: the person wants an existing folder's name changed.

### Fabric 305 — Folders_DeleteFolder

The sibling removes an existing folder entirely rather than editing its properties.

Choose Fabric 305 when: the person wants the folder permanently removed.
Choose this operation when: the person wants the folder to keep existing but with a different display name.
