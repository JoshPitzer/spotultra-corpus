---
plane: Fabric
spotultra_id: "309"
operation_id: Git_CommitToGit
capability: deployment-lifecycle/git-sync/commit
method: POST
path: /v1/workspaces/{workspaceId}/git/commitToGit
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 309 — Git_CommitToGit

## Use this when

- Changes made in a Fabric workspace need to be saved into its connected Git repository.
- A workspace is being connected to Git for the first time and its current content needs to be pushed as the initial commit.
- Every uncommitted change in the workspace should be committed together in one pass.
- Only a specific set of changed items should be committed, leaving other in-progress changes uncommitted for now.
- A commit needs a custom message describing what changed and why.
- Work in a workspace has reached a stable point and should be captured in source control before further edits continue.
- A team wants its Fabric workspace history tracked in Git the same way application code is tracked.
