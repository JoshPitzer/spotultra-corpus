---
plane: Fabric
spotultra_id: "306"
operation_id: Folders_GetFolder
capability: workspaces-folders/folders/get
method: GET
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 306 — Folders_GetFolder

## 1. Confirming a folder's name before referencing it

An automation script has a folder ID stored from an earlier step and needs to display the folder's current display name to a user. It calls this operation with that ID to retrieve the name without listing every folder in the workspace.

## 2. Checking a folder's current parent

Someone wants to know which folder a particular folder currently sits under before deciding whether to move it. They look up the folder by its ID and inspect `parentFolderId` in the response.

## 3. Verifying a folder still exists

Before proceeding with an operation that depends on a specific folder, a person checks that the folder is still present in the workspace by requesting it directly; a FolderNotFound response tells them it was removed or never existed.
