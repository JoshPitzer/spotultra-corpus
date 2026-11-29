---
plane: Fabric
spotultra_id: "305"
operation_id: Folders_DeleteFolder
capability: workspaces-folders/folders/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 305 — Folders_DeleteFolder

## 1. Removing a folder left over from a reorganization

After moving all of a folder's items and subfolders elsewhere as part of restructuring a workspace, someone deletes the now-empty folder so it no longer clutters the hierarchy.

## 2. Cleaning up a folder created by mistake

A person creates a folder with the wrong name or in the wrong place and, before adding anything to it, deletes it immediately rather than leaving it around.

## 3. Removing an obsolete empty project folder

A folder that was set up for a project that has since wrapped up sits empty in the workspace. Someone deletes it to keep the folder structure limited to what is still in use.
