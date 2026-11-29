---
plane: Fabric
spotultra_id: "728"
operation_id: Git_CreateWorkspaceRelation
capability: deployment-lifecycle/git-workspace-relations/create-workspace-relation
method: POST
path: /v1/workspaces/{workspaceId}/git/workspaceRelations
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 728 — Git_CreateWorkspaceRelation

## 1. Linking a related workspace for a deployment flow

A platform engineer creates a new workspace relation between the current workspace and a related
workspace as part of setting up a Git-integration-based deployment path.
