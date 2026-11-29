---
plane: Fabric
spotultra_id: "718"
operation_id: Git_DeleteWorkspaceRelation
capability: deployment-lifecycle/git-workspace-relations/delete-workspace-relation
method: DELETE
path: /v1/workspaces/{workspaceId}/git/workspaceRelations/{workspaceRelationId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 718 — Git_DeleteWorkspaceRelation

## 1. Removing an obsolete workspace relation

A platform engineer removes a Git workspace relation that pointed at a decommissioned related
workspace, so it no longer participates in Git-integration deployment flows.
