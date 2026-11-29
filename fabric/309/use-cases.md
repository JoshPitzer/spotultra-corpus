---
plane: Fabric
spotultra_id: "309"
operation_id: Git_CommitToGit
capability: deployment-lifecycle/git-sync/commit
method: POST
path: /v1/workspaces/{workspaceId}/git/commitToGit
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 309 — Git_CommitToGit

## 1. Saving a day's edits to source control

An analyst has updated several reports and a semantic model in their Fabric workspace over the course of the day. At the end of the session, they commit all uncommitted changes in the workspace to the connected Git repository in a single request, using commit mode "All".

## 2. Committing only the finished piece of a larger change

A workspace has several items in flight, but only one report is finished and ready to be checked in. The caller uses selective commit mode, naming just that report, so the rest of the in-progress work stays uncommitted in the workspace.

## 3. Performing the first commit after connecting a workspace to Git

A workspace has just been connected to a Git repository and its connection initialized. The caller commits the workspace's current content as the first commit to the remote branch, establishing the baseline that future Git syncs will build on.
