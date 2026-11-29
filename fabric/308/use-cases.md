---
plane: Fabric
spotultra_id: "308"
operation_id: Folders_MoveFolder
capability: workspaces-folders/folders/move
method: POST
path: /v1/workspaces/{workspaceId}/folders/{folderId}/move
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 308 — Folders_MoveFolder

## 1. Consolidating scattered folders under one parent

A workspace has several related folders sitting loosely at the workspace root. Someone moves each of them into a single new parent folder by setting `targetFolderId` to that parent, tidying the hierarchy without recreating any of the folders.

## 2. Promoting a subfolder to the top level

A folder currently nested inside another folder needs to stand on its own at the workspace's top level instead. The person moves it by calling this operation without a `targetFolderId`, which places it directly under the workspace.

## 3. Reassigning a folder to a different quarter or project folder

As part of reorganizing a workspace, a folder that was filed under the wrong year or project needs to sit under the correct one instead. Someone moves it by setting `targetFolderId` to the correct parent folder's ID, changing only its position in the hierarchy.
