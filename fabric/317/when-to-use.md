---
plane: Fabric
spotultra_id: "317"
operation_id: Git_UpdateFromGit
capability: deployment-lifecycle/git-sync/update-from-git
method: POST
path: /v1/workspaces/{workspaceId}/git/updateFromGit
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 317 — Git_UpdateFromGit

## Use this when

- A teammate pushed changes to the connected Git branch and the Fabric workspace needs to be brought up to date with them.
- A workspace was just connected to Git and initialized, and its content needs to be populated from the repository for the first time.
- The workspace should be synced to a specific commit on the remote branch after review or approval of that commit.
- Incoming Git changes need to be applied to the workspace, with explicit consent to override any items they affect.
- A known conflict between workspace and remote changes needs to be resolved in a chosen direction as part of pulling the update in.
- A workspace that fell behind the remote branch needs to catch up with everything that has been committed since.
- Someone wants the workspace to reflect exactly what's currently checked into the connected Git repository.
