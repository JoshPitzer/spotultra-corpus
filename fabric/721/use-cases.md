---
plane: Fabric
spotultra_id: "721"
operation_id: Git_ListWorkspaceRelations
capability: deployment-lifecycle/git-workspace-relations/list-workspace-relations
method: GET
path: /v1/workspaces/{workspaceId}/git/workspaceRelations
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 721 — Git_ListWorkspaceRelations

## 1. Auditing which workspaces are linked via Git integration

An administrator lists a workspace's Git workspace relations to confirm which other workspaces
are configured to participate in its Git integration setup.
