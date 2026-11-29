---
plane: Fabric
spotultra_id: "307"
operation_id: Folders_UpdateFolder
capability: workspaces-folders/folders/update
method: PATCH
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 307 — Folders_UpdateFolder

## 1. Renaming a folder to match a new naming convention

A team is standardizing folder names across a workspace and finds one folder still using an old naming pattern. They update its `displayName` to match the new convention, leaving its contents and its position in the hierarchy untouched.

## 2. Correcting a typo in a folder's name

Someone notices a folder was created with a misspelled display name. They call this operation with the corrected `displayName` so the folder's name is fixed going forward.

## 3. Renaming a folder as its purpose changes

A folder originally created for one purpose is being repurposed for something else. Rather than creating a new folder and moving everything into it, the person renames the existing folder to reflect its new purpose.
