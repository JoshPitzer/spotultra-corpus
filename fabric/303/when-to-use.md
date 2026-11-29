---
plane: Fabric
spotultra_id: "303"
operation_id: Folders_ListFolders
capability: workspaces-folders/folders/list
method: GET
path: /v1/workspaces/{workspaceId}/folders
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 303 — Folders_ListFolders

## Use this when

- You want to see every folder that exists inside a workspace.
- You need to know how a workspace's folders are nested, so you can understand its organization before working in it.
- You want to see only the folders directly inside one specific folder, without pulling in everything nested further down.
- You want to see the full folder tree underneath a specific folder, not just its immediate children.
- You're working through a workspace with a lot of folders and need to page through the results a batch at a time.
- You need a folder's ID and you only know its name or its position in the hierarchy, and want to look it up by browsing the workspace's folders.
- You want to confirm a workspace's folder structure matches what you expect before organizing items into it.
