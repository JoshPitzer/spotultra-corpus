---
plane: Fabric
spotultra_id: "317"
operation_id: Git_UpdateFromGit
capability: deployment-lifecycle/git-sync/update-from-git
method: POST
path: /v1/workspaces/{workspaceId}/git/updateFromGit
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 317 — Git_UpdateFromGit

## Commonly confused with

### Fabric 309 — Git_CommitToGit

This id updates the workspace from the connected Git repository's latest commit, pulling remote changes in; sibling 309 commits the workspace's own uncommitted changes out to the connected Git repository, in the opposite direction.

Choose Fabric 309 when: local changes made in the workspace need to be saved into the connected Git repository.
Choose this operation when: the workspace needs to be brought up to date with commits that were pushed to the remote branch.

### Fabric 316 — Git_GetStatus

This id actually updates the workspace from the connected Git repository's latest commit, pulling remote changes in; sibling 316 only reports the sync state between the workspace and the remote branch, in both directions, without changing either side.

Choose Fabric 316 when: the need is to inspect the current state of differences and conflicts between the workspace and the remote branch, without applying any changes.
Choose this operation when: the workspace needs to be brought up to date with commits that were pushed to the remote branch, not just checked against them.
