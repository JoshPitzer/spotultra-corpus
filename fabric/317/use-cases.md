---
plane: Fabric
spotultra_id: "317"
operation_id: Git_UpdateFromGit
capability: deployment-lifecycle/git-sync/update-from-git
method: POST
path: /v1/workspaces/{workspaceId}/git/updateFromGit
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 317 — Git_UpdateFromGit

## 1. Picking up a teammate's changes from the shared branch

A colleague pushed several report and semantic model updates to the branch connected to the workspace. The workspace owner updates the workspace from that latest remote commit so their local Fabric workspace reflects the newest shared work.

## 2. Populating a workspace right after connecting it to Git

A workspace has just been connected to a Git repository and the connection has been initialized, but the workspace itself is still empty of the repository's content. The first update-from-Git call performs a full update, bringing every item from the repository into the workspace.

## 3. Applying a resolved update after a known conflict

The workspace and the remote branch both had changes to the same item. After deciding how the conflict should be resolved, the caller runs the update with that conflict resolution specified, so the update can proceed instead of being blocked.
