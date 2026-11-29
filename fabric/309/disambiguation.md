---
plane: Fabric
spotultra_id: "309"
operation_id: Git_CommitToGit
capability: deployment-lifecycle/git-sync/commit
method: POST
path: /v1/workspaces/{workspaceId}/git/commitToGit
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 309 — Git_CommitToGit

## Commonly confused with

### Fabric 316 — Git_GetStatus

This id commits the workspace's uncommitted changes to the connected Git repository (a write, POST); sibling 316 only retrieves the current sync status between the workspace and its connected Git repository (a read, GET) without changing anything.

Choose Fabric 316 when: the goal is to see what has changed, what's pending, or whether there's a conflict, without pushing anything to Git.
Choose this operation when: the goal is to actually push the workspace's changes into the connected Git repository as a commit.

### Fabric 317 — Git_UpdateFromGit

This id pushes the workspace's own uncommitted changes out to the connected Git repository; sibling 317 pulls the connected Git repository's latest commit into the workspace, in the opposite direction.

Choose Fabric 317 when: the workspace needs to be brought up to date with commits that were pushed to the remote branch.
Choose this operation when: local changes made in the workspace need to be saved into the connected Git repository.
