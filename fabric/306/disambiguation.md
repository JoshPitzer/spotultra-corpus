---
plane: Fabric
spotultra_id: "306"
operation_id: Folders_GetFolder
capability: workspaces-folders/folders/get
method: GET
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 306 — Folders_GetFolder

## Commonly confused with

### Fabric 303 — Folders_ListFolders

The sibling reads the whole collection of folders in a workspace; this operation reads exactly one folder by ID.

Choose Fabric 303 when: the person wants to see the set of folders in a workspace, or doesn't already know a specific folder's ID.
Choose this operation when: the person already knows which folder they want and just needs its details.

### Fabric 304 — Folders_CreateFolder

The sibling creates a folder; this operation only reads one that already exists.

Choose Fabric 304 when: the person wants a new folder brought into existence.
Choose this operation when: the person wants details about a folder that is already there.

### Fabric 307 — Folders_UpdateFolder

The sibling edits the folder this operation would read; this operation makes no change.

Choose Fabric 307 when: the person wants to change the folder's display name.
Choose this operation when: the person just wants to see the folder's current properties, not change them.

### Fabric 305 — Folders_DeleteFolder

The sibling removes the folder this operation would read; this operation makes no change.

Choose Fabric 305 when: the person wants the folder permanently removed.
Choose this operation when: the person just wants to see the folder's current properties, not remove it.

### Fabric 308 — Folders_MoveFolder

The sibling relocates the folder this operation would read; this operation makes no change.

Choose Fabric 308 when: the person wants to change which parent folder the folder sits under.
Choose this operation when: the person just wants to see the folder's current properties, including its current parent, not change them.
