---
plane: Fabric
spotultra_id: "314"
operation_id: Git_GetMyGitCredentials
capability: deployment-lifecycle/git-credentials/get
method: GET
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 314 — Git_GetMyGitCredentials

## Commonly confused with

### Fabric 315 — Git_UpdateMyGitCredentials

Sibling 315 changes the caller's Git credentials configuration for the workspace, rather than merely reading it.

Choose Fabric 315 when: the goal is to set or change your Git credentials source for a workspace.
Choose this operation when: the goal is to see your current Git credentials configuration without changing it.
