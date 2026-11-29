---
plane: Fabric
spotultra_id: "315"
operation_id: Git_UpdateMyGitCredentials
capability: deployment-lifecycle/git-credentials/update
method: PATCH
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 315 — Git_UpdateMyGitCredentials

## Commonly confused with

### Fabric 314 — Git_GetMyGitCredentials

Sibling 314 only reads the caller's current Git credentials configuration for the workspace; it makes no changes.

Choose Fabric 314 when: the goal is to see your current Git credentials configuration without changing it.
Choose this operation when: the goal is to set or change your Git credentials source for a workspace.
