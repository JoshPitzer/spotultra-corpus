---
plane: Fabric
spotultra_id: "316"
operation_id: Git_GetStatus
capability: deployment-lifecycle/git-sync/get-status
method: GET
path: /v1/workspaces/{workspaceId}/git/status
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 316 — Git_GetStatus

## Commonly confused with

### Fabric 309 — Git_CommitToGit

This id only retrieves the current sync status between the workspace and its connected Git repository (a read, GET) without changing anything; sibling 309 commits the workspace's uncommitted changes to the connected Git repository (a write, POST).

Choose Fabric 309 when: the goal is to actually push the workspace's changes into the connected Git repository as a commit.
Choose this operation when: the goal is to see what has changed, what's pending, or whether there's a conflict, without pushing anything to Git.

### Fabric 317 — Git_UpdateFromGit

This id only reports the sync state between the workspace and the remote branch, in both directions, without changing either side; sibling 317 actually updates the workspace from the connected Git repository's latest commit, pulling remote changes in.

Choose Fabric 317 when: the workspace needs to be brought up to date with commits that were pushed to the remote branch, not just checked against them.
Choose this operation when: the need is to inspect the current state of differences and conflicts between the workspace and the remote branch, without applying any changes.
