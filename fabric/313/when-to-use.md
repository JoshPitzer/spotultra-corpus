---
plane: Fabric
spotultra_id: "313"
operation_id: Git_InitializeConnection
capability: deployment-lifecycle/git-connection/initialize-connection
method: POST
path: /v1/workspaces/{workspaceId}/git/initializeConnection
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 313 — Git_InitializeConnection

## Use this when

- A workspace was just connected to a Git repository and branch, and you need to start reconciling content between the two.
- You want to find out whether a workspace needs to be updated from Git or committed to Git before a full sync can complete.
- Both the workspace and the remote branch already hold content, and you need to choose which of the two takes precedence.
- You're setting up Git integration end to end and have reached the step after connecting but before the first sync.
- You need to kick off the initialization of a Git connection and are prepared to poll for its result if it runs as a long-running operation.
