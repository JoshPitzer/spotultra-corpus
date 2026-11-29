---
plane: Fabric
spotultra_id: "314"
operation_id: Git_GetMyGitCredentials
capability: deployment-lifecycle/git-credentials/get
method: GET
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 314 — Git_GetMyGitCredentials

## Use this when

- You want to check how your own Git credentials are currently configured for a Git-connected workspace.
- You need to confirm whether your Git access is automatic, tied to a configured connection, or not set up at all.
- You're troubleshooting a failed Git sync and want to see, before changing anything, what credentials source is currently in effect for you.
- You want to find the connection ID currently backing your Git credentials in a workspace.
- You're about to update your Git credentials and want to see the current configuration first.
