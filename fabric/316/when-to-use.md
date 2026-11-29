---
plane: Fabric
spotultra_id: "316"
operation_id: Git_GetStatus
capability: deployment-lifecycle/git-sync/get-status
method: GET
path: /v1/workspaces/{workspaceId}/git/status
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 316 — Git_GetStatus

## Use this when

- Someone wants to see what's changed in a Fabric workspace since it last synced with its connected Git repository.
- A check is needed for whether a workspace has anything ready to commit before running a commit.
- A check is needed for whether the remote branch has commits that haven't yet been pulled into the workspace.
- It's important to know whether an item has been changed both in the workspace and on the remote branch at the same time, before deciding how to proceed.
- A dashboard or tool needs to display the current Git sync state of a workspace to a user.
- Confirmation is needed that a workspace and its connected branch are fully in sync, with nothing pending on either side.
- The workspace's current head hash and the remote's latest commit hash need to be looked up before performing a commit or update operation.
