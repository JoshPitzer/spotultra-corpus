---
plane: Fabric
spotultra_id: "316"
operation_id: Git_GetStatus
capability: deployment-lifecycle/git-sync/get-status
method: GET
path: /v1/workspaces/{workspaceId}/git/status
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 316 — Git_GetStatus

## 1. Reviewing pending changes before committing

Before running a commit, someone wants to see exactly which items in the workspace have uncommitted changes. Getting the Git status lists every changed item along with its type of change, so the commit can be scoped or verified before it happens.

## 2. Checking whether the remote branch has new commits to pull in

A teammate pushed changes to the connected branch, and the workspace owner wants to confirm what's waiting to be pulled in before running an update from Git. Getting the status shows the remote-side changes without altering the workspace.

## 3. Detecting a conflict before it causes a failed sync

An item was edited both in the Fabric workspace and directly in the Git repository. Before attempting to commit or update, the caller checks the Git status to see the conflict flagged explicitly, so they can decide how to resolve it rather than have a sync operation fail unexpectedly.
