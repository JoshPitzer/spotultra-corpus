---
plane: Fabric
spotultra_id: "310"
operation_id: Git_Connect
capability: deployment-lifecycle/git-connection/connect
method: POST
path: /v1/workspaces/{workspaceId}/git/connect
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 310 — Git_Connect

## Use this when

- You want to link a workspace to a Git repository and branch for the first time.
- You're setting up source control for a workspace so its content can be version-tracked in Azure DevOps or GitHub.
- You want to point a workspace at a specific directory within a repository's branch.
- You need to configure which Git credentials a workspace connection should authenticate with, such as a configured connection for GitHub.
- You're preparing a workspace for a full Git integration setup before initializing and syncing its content.
