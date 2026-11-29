---
plane: Fabric
spotultra_id: "305"
operation_id: Folders_DeleteFolder
capability: workspaces-folders/folders/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 305 — Folders_DeleteFolder

## Use this when

- You want an empty folder permanently removed from a workspace.
- You've already emptied out a folder's contents and no longer need the folder itself.
- You're cleaning up a workspace's folder structure and want to get rid of an unused, empty folder.
- You created a folder by mistake and want it removed before anything gets placed in it.
- You've finished reorganizing a workspace and want to remove the now-empty folders left behind.
