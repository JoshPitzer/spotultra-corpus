---
plane: Fabric
spotultra_id: "308"
operation_id: Folders_MoveFolder
capability: workspaces-folders/folders/move
method: POST
path: /v1/workspaces/{workspaceId}/folders/{folderId}/move
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 308 — Folders_MoveFolder

## Use this when

- You want to relocate an existing folder to sit under a different folder in the same workspace.
- You're reorganizing a workspace's hierarchy and need a folder to move without recreating it.
- You want to move a folder out of its current parent folder and back up to the workspace's top level.
- You need a folder to become a subfolder of a different folder than the one it currently sits in.
- You're consolidating scattered folders under a single parent and need each one relocated there.
