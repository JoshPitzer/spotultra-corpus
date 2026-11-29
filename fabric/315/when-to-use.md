---
plane: Fabric
spotultra_id: "315"
operation_id: Git_UpdateMyGitCredentials
capability: deployment-lifecycle/git-credentials/update
method: PATCH
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 315 — Git_UpdateMyGitCredentials

## Use this when

- You need to switch your own Git credentials source for a workspace to a configured connection, automatic, or none.
- Your Git credentials were never set up in a workspace and you need to configure them for the first time.
- A configured connection changed and you need to point your Git credentials at the new connection ID.
- You're troubleshooting failed Git syncs and need to reset your credentials source to resolve them.
- You want to stop using a previously configured Git credentials source and clear it to none.
